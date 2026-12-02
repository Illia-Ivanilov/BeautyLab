import assert from "node:assert/strict";
import { test } from "node:test";
import { categories, featuredIds, formatDuration, masters, services } from "./salon.ts";

test("service ids are unique and featured ids exist", () => {
  assert.equal(new Set(services.map((s) => s.id)).size, services.length);
  for (const id of featuredIds) assert.ok(services.some((s) => s.id === id), id);
  assert.ok(services.length >= 15 && services.length <= 20);
});

test("every area has a short and a long service and a master", () => {
  for (const c of categories) {
    const list = services.filter((s) => s.category === c.id);
    assert.ok(list.some((s) => s.duration <= 60), `${c.id} short`);
    assert.ok(list.some((s) => s.duration >= 120), `${c.id} long`);
    assert.ok(masters.some((m) => m.areas.includes(c.id)), `${c.id} master`);
  }
});

test("durations are formatted in Ukrainian", () => {
  assert.equal(formatDuration(40), "40 хв");
  assert.equal(formatDuration(90), "1 год 30 хв");
  assert.equal(formatDuration(180), "3 год");
});
