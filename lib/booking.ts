// Shared by the form and the route handler. No Next or alias imports so node can run the tests directly.

export const timeWindows = ["morning", "day", "evening"] as const;
export type TimeWindow = (typeof timeWindows)[number];

export type BookingField = "name" | "phone" | "service" | "master" | "date" | "timeWindow" | "comment" | "consent";

export type BookingData = {
  name: string;
  phone: string;
  service: string;
  master: string;
  date: string;
  timeWindow: TimeWindow | "";
  comment: string;
};

export type BookingResult =
  | { ok: true; data: BookingData }
  | { ok: false; errors: Partial<Record<BookingField, string>> };

export const messages = {
  name: "Вкажіть, будь ласка, ім'я",
  phone: "Введіть номер у форматі +380 XX XXX XX XX",
  service: "Оберіть послугу",
  master: "Оберіть майстра зі списку",
  date: "Оберіть дату, яка ще не минула",
  timeWindow: "Оберіть час із запропонованих",
  comment: "Коментар занадто довгий",
  consent: "Потрібна згода на обробку даних",
} as const;

/** Up to 9 digits after +380, whatever way the number was typed or pasted. */
function localDigits(input: string): string {
  const digits = input.replace(/\D/g, "");
  if ("380".startsWith(digits)) return ""; // only the prefix typed so far
  if (digits.startsWith("380")) return digits.slice(3, 12);
  if (digits.startsWith("80")) return digits.slice(2, 11);
  if (digits.startsWith("0")) return digits.slice(1, 10);
  return digits.slice(0, 9);
}

/** Progressive input mask: "+380 XX XXX XX XX". Empty input stays empty. */
export function formatPhone(input: string): string {
  const d = localDigits(input);
  if (!d) return "";
  const parts = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return `+380 ${parts.join(" ")}`;
}

/** "+380XXXXXXXXX" or null when the number is incomplete. */
export function normalizePhone(input: string): string | null {
  const d = localDigits(input);
  return d.length === 9 ? `+380${d}` : null;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * Validates raw form or JSON input. `now` is injected for deterministic tests;
 * serviceIds/masterIds come from data files so this module stays import-free.
 */
export function validateBooking(
  raw: unknown,
  opts: { serviceIds: readonly string[]; masterIds: readonly string[]; now: Date },
): BookingResult {
  const input = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  const errors: Partial<Record<BookingField, string>> = {};

  const name = str(input.name);
  if (name.length < 2 || name.length > 80) errors.name = messages.name;

  const phone = normalizePhone(str(input.phone));
  if (!phone) errors.phone = messages.phone;

  const service = str(input.service);
  if (!opts.serviceIds.includes(service)) errors.service = messages.service;

  // Empty master means "any".
  const master = str(input.master);
  if (master && !opts.masterIds.includes(master)) errors.master = messages.master;

  // ponytail: compares with UTC today minus one day so Kyiv "today" is never rejected on a UTC server.
  const date = str(input.date);
  if (date) {
    const earliest = new Date(opts.now.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const real = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
    if (!real || date < earliest) errors.date = messages.date;
  }

  const timeWindow = str(input.timeWindow);
  if (timeWindow && !(timeWindows as readonly string[]).includes(timeWindow)) errors.timeWindow = messages.timeWindow;

  const comment = str(input.comment);
  if (comment.length > 500) errors.comment = messages.comment;

  if (input.consent !== true) errors.consent = messages.consent;

  if (Object.keys(errors).length > 0 || !phone) return { ok: false, errors };
  return { ok: true, data: { name, phone, service, master, date, timeWindow: timeWindow as TimeWindow | "", comment } };
}
