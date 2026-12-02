import assert from "node:assert/strict";
import { test } from "node:test";
import { formatPhone, normalizePhone, validateBooking } from "./booking.ts";

const opts = { serviceIds: ["gel-manicure"], masterIds: ["olena"], now: new Date("2026-12-02T12:00:00Z") };
const valid = { name: "Ірина", phone: "+380 50 123 45 67", service: "gel-manicure", consent: true };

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
  const r = validateBooking({ ...valid, name: "  Ірина ", date: "2026-12-05", timeWindow: "day" }, opts);
  assert.ok(r.ok);
  assert.equal(r.data.phone, "+380501234567");
  assert.equal(r.data.name, "Ірина");
});

test("required fields are reported", () => {
  const r = validateBooking({}, opts);
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.errors).sort(), ["consent", "name", "phone", "service"]);
});

test("unknown service, past date and bad time window are rejected", () => {
  const r = validateBooking({ ...valid, service: "nope", date: "2026-11-20", timeWindow: "night" }, opts);
  assert.ok(!r.ok);
  assert.deepEqual(Object.keys(r.errors).sort(), ["date", "service", "timeWindow"]);
});

test("today is accepted as a date", () => {
  assert.ok(validateBooking({ ...valid, date: "2026-12-02" }, opts).ok);
});
