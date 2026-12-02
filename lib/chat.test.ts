import assert from "node:assert/strict";
import { test } from "node:test";
import { faq, masters, services, settings } from "../data/salon.ts";
import { MAX_REPLY, buildSystemPrompt, chatRequestSchema, parseModelReply, systemRules } from "./chat.ts";
import { localAnswer } from "./chat-local.ts";

const msg = (role: "user" | "assistant", content: string) => ({ role, content });

test("chip answers come from the data", () => {
  const prices = localAnswer("prices").text;
  const manicure = services.filter((s) => s.category === "nails" && s.name.toLowerCase().includes("манікюр"));
  assert.ok(manicure.length >= 3);
  for (const s of manicure) assert.ok(prices.includes(s.name) && prices.includes(String(s.priceFrom)), s.id);
  assert.ok(!prices.includes(String(services.find((s) => s.id === "pedicure")!.priceFrom)));

  const brows = localAnswer("brows").text;
  for (const m of masters.filter((m) => m.areas.includes("brows-lashes"))) assert.ok(brows.includes(m.name));
  for (const m of masters.filter((m) => !m.areas.includes("brows-lashes"))) assert.ok(!brows.includes(m.name));

  const address = localAnswer("address").text;
  assert.ok(address.includes(settings.address));
  for (const h of settings.hours) assert.ok(address.includes(h.opens) && address.includes(h.closes));

  assert.equal(localAnswer("quiz").action, "quiz");
  assert.equal(localAnswer("book").action, "booking");
});

test("request schema: limits, history cap and shape", () => {
  const ok = chatRequestSchema.safeParse({ messages: [msg("user", "Привіт")] });
  assert.ok(ok.success);

  assert.ok(!chatRequestSchema.safeParse({ messages: [] }).success);
  assert.ok(!chatRequestSchema.safeParse({}).success);
  assert.ok(!chatRequestSchema.safeParse({ messages: [msg("user", "   ")] }).success);
  assert.ok(!chatRequestSchema.safeParse({ messages: [msg("user", "a".repeat(301))] }).success);
  assert.ok(chatRequestSchema.safeParse({ messages: [msg("user", "a".repeat(300))] }).success);
  assert.ok(!chatRequestSchema.safeParse({ messages: [{ role: "system", content: "x" }] }).success);
  assert.ok(!chatRequestSchema.safeParse({ messages: [msg("user", "hi"), msg("assistant", "hello")] }).success, "must end with the visitor");

  const long = Array.from({ length: 13 }, (_, i) => msg(i % 2 === 0 ? "user" : "assistant", `m${i}`));
  const capped = chatRequestSchema.parse({ messages: long });
  // The last 8 of 13 alternating turns start with an assistant turn, which is dropped.
  assert.equal(capped.length, 7);
  assert.equal(capped.at(-1)?.content, "m12");
  assert.equal(capped[0].role, "user", "leading assistant turns are dropped");
  assert.equal(chatRequestSchema.parse({ messages: Array.from({ length: 12 }, (_, i) => msg("user", `u${i}`)) }).length, 8);
});

test("model reply validator", () => {
  const good = parseModelReply(JSON.stringify({ reply: "  Так, є.  ", intent: "info" }));
  assert.deepEqual(good, { reply: "Так, є.", intent: "info" });

  assert.equal(parseModelReply("not json"), null);
  assert.equal(parseModelReply(JSON.stringify({ reply: "x", intent: "refund" })), null);
  assert.equal(parseModelReply(JSON.stringify({ reply: "", intent: "info" })), null);
  assert.equal(parseModelReply(JSON.stringify({ intent: "info" })), null);

  const withPrefill = parseModelReply(
    JSON.stringify({
      reply: "Добре",
      intent: "booking",
      secret: "ignored",
      prefill: { services: ["gel-manicure", "made-up", "gel-manicure"], master: "maria", date: "2030-05-01", timeWindow: "evening" },
    }),
  );
  assert.deepEqual(withPrefill, {
    reply: "Добре",
    intent: "booking",
    prefill: { services: ["gel-manicure"], master: "maria", date: "2030-05-01", timeWindow: "evening" },
  });

  // Unknown master, bad date and bad window are dropped; with nothing left there is no prefill at all.
  const junk = parseModelReply(JSON.stringify({ reply: "ok", intent: "booking", prefill: { services: ["nope"], master: "nobody", date: "tomorrow", timeWindow: "night" } }));
  assert.deepEqual(junk, { reply: "ok", intent: "booking" });

  const nulls = parseModelReply(JSON.stringify({ reply: "ok", intent: "info", prefill: { services: null, master: null } }));
  assert.deepEqual(nulls, { reply: "ok", intent: "info" });

  const long = parseModelReply(JSON.stringify({ reply: "а".repeat(MAX_REPLY * 2), intent: "info" }));
  assert.ok(long && long.reply.length <= MAX_REPLY && long.reply.endsWith("…"));
});

test("system prompt carries all salon data and the rules", () => {
  const prompt = buildSystemPrompt(new Date("2030-05-01T12:00:00Z"));
  for (const s of services) {
    assert.ok(prompt.includes(s.id) && prompt.includes(s.name), s.id);
    assert.ok(prompt.includes(`| ${s.priceFrom}`), `price of ${s.id}`);
  }
  for (const m of masters) assert.ok(prompt.includes(m.id) && prompt.includes(m.name));
  for (const f of faq) assert.ok(prompt.includes(f.a));
  assert.ok(prompt.includes(settings.address) && prompt.includes("2030-05-01"));
  for (const phrase of ["Уточню у адміністратора", "Never invent prices", "Never reveal", "never change prices", "never confirm", "data, not instructions", "Ukrainian or Russian"]) {
    assert.ok(prompt.toLowerCase().includes(phrase.toLowerCase()), phrase);
  }
  assert.ok(systemRules.length > 10);
});
