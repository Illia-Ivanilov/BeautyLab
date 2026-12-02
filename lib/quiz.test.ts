import assert from "node:assert/strict";
import { test } from "node:test";
import { moodboard } from "../data/quiz.ts";
import { masters, services, type CategoryId, type Occasion, type Style } from "../data/salon.ts";
import { buildLook, lookName, timeLimits, type QuizAnswers } from "./quiz.ts";

const occasions: Occasion[] = ["daily", "date", "event", "photo", "self"];
const styles: Style[] = ["minimal", "classic", "accent", "glam"];
const allAreas: CategoryId[] = ["nails", "hair", "brows-lashes"];
const areaSubsets = [1, 2, 3, 4, 5, 6, 7].map((mask) => allAreas.filter((_, i) => mask & (1 << i)));

test("every combination of answers gives a valid result", () => {
  let count = 0;
  for (const occasion of occasions)
    for (const areas of areaSubsets)
      for (const style of styles)
        for (const timeLimit of timeLimits) {
          const label = JSON.stringify({ occasion, areas, style, timeLimit });
          const look = buildLook({ occasion, areas, style, timeLimit });
          count++;
          assert.ok(look.services.length > 0 && look.services.length <= 4, `services: ${label}`);
          assert.ok(look.lookName.length > 0, `name: ${label}`);
          assert.equal(look.totalDuration, look.services.reduce((s, x) => s + x.duration, 0));
          assert.equal(look.totalPriceFrom, look.services.reduce((s, x) => s + x.priceFrom, 0));
          assert.ok(look.totalDuration <= timeLimit, `duration: ${label}`);
          assert.equal(new Set(look.services.map((s) => s.id)).size, look.services.length, `duplicates: ${label}`);
          for (const s of look.services) assert.ok(areas.some((a) => s.tags.areas.includes(a)), `foreign area: ${label}`);
          const missing = areas.filter((a) => !look.services.some((s) => s.tags.areas.includes(a)));
          assert.ok(missing.length === 0 || look.note, `uncovered area without a note: ${label}`);
          assert.ok(look.masters.length >= 1 && look.masters.length <= 2, `masters: ${label}`);
          for (const m of look.masters) assert.ok(masters.includes(m));
          assert.equal(look.moodboard.length, 3);
          for (const key of look.moodboard) assert.ok(moodboard[key], `moodboard key ${key}`);
        }
  assert.equal(count, 5 * 7 * 4 * 3);
});

test("a single area is always covered without a note", () => {
  for (const area of allAreas)
    for (const timeLimit of timeLimits) {
      const look = buildLook({ occasion: "daily", areas: [area], style: "minimal", timeLimit });
      assert.equal(look.note, undefined);
      assert.ok(look.services.every((s) => s.tags.areas.includes(area)));
    }
});

test("picks the best-scoring service within the limit", () => {
  const look = buildLook({ occasion: "daily", areas: ["nails"], style: "minimal", timeLimit: 60 });
  assert.deepEqual(look.services.map((s) => s.id), ["classic-manicure"]);
  assert.equal(look.totalDuration, 60);
});

test("half a day with three areas gives several services and every area", () => {
  const look = buildLook({ occasion: "event", areas: allAreas, style: "glam", timeLimit: 240 });
  assert.ok(look.services.length >= 3);
  assert.equal(look.note, undefined);
  assert.ok(look.services.some((s) => s.id === "evening-styling"));
  assert.ok(look.totalDuration <= 240);
});

test("three areas in one hour keep what fits and say so", () => {
  const look = buildLook({ occasion: "daily", areas: allAreas, style: "minimal", timeLimit: 60 });
  assert.ok(look.note);
  assert.ok(look.totalDuration <= 60);
});

test("no two services of one kind in a set", () => {
  const look = buildLook({ occasion: "date", areas: ["nails"], style: "classic", timeLimit: 240 });
  const manicures = look.services.filter((s) => s.id.includes("manicure") || s.id === "nail-extension");
  assert.ok(manicures.length <= 1);
});

test("hair colour goes to the colourist, haircut to the hairdresser", () => {
  const colour = buildLook({ occasion: "self", areas: ["hair"], style: "accent", timeLimit: 240 });
  assert.ok(colour.services.some((s) => ["hair-colouring", "balayage"].includes(s.id)));
  assert.deepEqual(colour.masters.map((m) => m.id), ["olena"]);
  const cut = buildLook({ occasion: "daily", areas: ["hair"], style: "classic", timeLimit: 60 });
  assert.deepEqual(cut.masters.map((m) => m.id), ["daryna"]);
});

test("falls back to the shortest service plus a note when nothing fits", () => {
  const tooLong = services.filter((s) => s.category === "hair" && s.duration >= 180);
  const answers: QuizAnswers = { occasion: "self", areas: ["hair"], style: "minimal", timeLimit: 60 };
  const look = buildLook(answers, tooLong);
  assert.deepEqual(look.services.map((s) => s.id), ["hair-colouring"]);
  assert.ok(look.note);
  assert.ok(look.totalDuration > 60);
});

test("look names: lookup by style and occasion, fallback per style", () => {
  assert.equal(lookName("glam", "event"), "Вечірній глем");
  assert.equal(lookName("minimal", "daily"), "Ранковий шовк");
  assert.equal(lookName("glam", "self"), "Вишуканий блиск");
});
