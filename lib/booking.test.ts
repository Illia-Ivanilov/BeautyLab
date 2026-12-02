import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPhone, normalizePhone, validateBooking } from "./booking.ts";

const now = new Date("2026-12-02T12:00:00Z");
const valid = { name: "Ірина", phone: "+380 50 123 45 67", services: ["gel-manicure"], consent: true };

test("phone is normalised from common inputs", () => {
  for (const input of ["+380501234567", "0501234567", "380501234567", "+380 50 123 45 67", "050-123-45-67"]) {
    assert.equal(normalizePhone(input), "+380501234567", input);
  }
  assert.equal(normalizePhone("+38050123"), null);
  assert.equal(normalizePhone(""), null);
});

test("phone mask formats progressively", () => {
  assert.equal(formatPhone(""), "");
  assert.equal(formatPhone("+38"), "");
  assert.equal(formatPhone("0501"), "+380 50 1");
  assert.equal(formatPhone("0501234567"), "+380 50 123 45 67");
});

test("valid booking passes and is trimmed", () => {
  const r = validateBooking({ ...valid, name: "  Ірина ", date: "2026-12-05", timeWindow: "day" }, now);
  assert.ok(r.ok);
  assert.equal(r.data.phone, "+380501234567");
  assert.equal(r.data.name, "Ірина");
});

test("required fields are reported", () => {
  const r = validateBooking({}, now);
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.errors).sort(), ["consent", "name", "phone", "services"]);
});

test("unknown service, past date and bad time window are rejected", () => {
  const r = validateBooking({ ...valid, services: ["nope"], date: "2026-11-20", timeWindow: "night" }, now);
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.errors).sort(), ["date", "services", "timeWindow"]);
});

test("today is accepted as a date", () => {
  assert.ok(validateBooking({ ...valid, date: "2026-12-02" }, now).ok);
});

test("several services are accepted, deduplicated and kept in order", () => {
  const r = validateBooking({ ...valid, services: ["gel-manicure", "pedicure", "gel-manicure"], master: "maria" }, now);
  assert.ok(r.ok);
  assert.deepEqual(r.data.services, ["gel-manicure", "pedicure"]);
  assert.equal(r.data.master, "maria");
});

test("one unknown service id among valid ones is rejected", () => {
  const r = validateBooking({ ...valid, services: ["gel-manicure", "nope"] }, now);
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.errors), ["services"]);
});

test("empty services list, wrong type and unknown master are rejected", () => {
  for (const services of [[], "gel-manicure", undefined]) {
    const r = validateBooking({ ...valid, services }, now);
    assert.ok(!r.ok);
    assert.ok(r.errors.services);
  }
  const m = validateBooking({ ...valid, master: "nobody" }, now);
  assert.ok(!m.ok);
  assert.ok(m.errors.master);
});
