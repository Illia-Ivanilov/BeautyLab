import { buildSystemPrompt, chatRequestSchema, parseModelReply } from "@/lib/chat";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 10;
// Well below the free quota (the bot project noted ~500 requests per day; check AI Studio for the current number).
const DAILY_CAP = 200;
// ponytail: in-memory per-instance counters; they reset on cold start and are not shared between instances, so the real ceiling is DAILY_CAP x instances. Upgrade to KV if abused.
const hits = new Map<string, number[]>();
let day = { key: "", count: 0 };

function limited(ip: string, now: number): boolean {
  const key = new Date(now).toISOString().slice(0, 10);
  if (day.key !== key) day = { key, count: 0 };
  if (day.count >= DAILY_CAP) return true;

  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_IP) return true;
  recent.push(now);
  hits.set(ip, recent);
  day.count++;
  if (hits.size > 1000) for (const [k, times] of hits) if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(k);
  return false;
}

// Never returns upstream text or the key: the client only sees a short code and shows its own friendly message.
const fail = (error: "rate_limited" | "bad_request" | "unavailable", status: number) => Response.json({ ok: false, error }, { status });

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!key || !model) return fail("unavailable", 503);

  const body: unknown = await request.json().catch(() => null);
  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) return fail("bad_request", 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip, Date.now())) return fail("rate_limited", 429);

  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: buildSystemPrompt() }] },
        contents: parsed.data.map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.content }] })),
        // No temperature: the current Gemini 3.x models ignore it and later ones reject it with HTTP 400.
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              reply: { type: "STRING" },
              intent: { type: "STRING", enum: ["info", "booking", "handoff"] },
              prefill: {
                type: "OBJECT",
                properties: {
                  services: { type: "ARRAY", items: { type: "STRING" } },
                  master: { type: "STRING" },
                  date: { type: "STRING" },
                  timeWindow: { type: "STRING", enum: ["morning", "day", "evening"] },
                },
              },
            },
            required: ["reply", "intent"],
          },
        },
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.log(`[chat] upstream status ${res.status}`);
      return fail("unavailable", 502);
    }
    const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
    const reply = parseModelReply(data.candidates?.[0]?.content?.parts?.[0]?.text ?? "");
    if (!reply) {
      console.log("[chat] invalid model output");
      return fail("unavailable", 502);
    }
    return Response.json({ ok: true, ...reply });
  } catch (error) {
    console.log(`[chat] request failed: ${error instanceof Error ? error.name : "unknown"}`);
    return fail("unavailable", 502);
  }
}
