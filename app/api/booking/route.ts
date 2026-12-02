import { masters } from "@/data/masters";
import { services } from "@/data/services";
import { validateBooking } from "@/lib/booking";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
// ponytail: in-memory per-instance limit; resets on cold start and is not shared between instances. Upgrade to KV if abused.
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) for (const [key, times] of hits) if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(key);
  return recent.length > MAX_REQUESTS;
}

const ok = () => Response.json({ ok: true });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip, Date.now())) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Bots fill the hidden field; pretend it worked and drop the request.
  if (typeof body === "object" && body !== null && (body as Record<string, unknown>).website) return ok();

  const result = validateBooking(body, {
    serviceIds: services.map((s) => s.id),
    masterIds: masters.map((m) => m.id),
    now: new Date(),
  });
  if (!result.ok) return Response.json({ ok: false, errors: result.errors }, { status: 400 });

  const payload = { ...result.data, source: "website", createdAt: new Date().toISOString() };
  const url = process.env.N8N_WEBHOOK_URL;

  if (process.env.DEMO_MODE === "true" || !url) {
    console.log("[booking] demo mode, not forwarded:", payload);
    return ok();
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", "x-webhook-secret": process.env.N8N_WEBHOOK_SECRET ?? "" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
  } catch (error) {
    // The visitor still sees success; the request is kept in the server log so it is not lost.
    console.log("[booking] webhook failed, logged instead:", error instanceof Error ? error.message : "unknown error", payload);
  }
  return ok();
}
