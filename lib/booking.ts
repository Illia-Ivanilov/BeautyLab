// One zod schema shared by the form (client) and /api/booking (server).
// Relative imports with extensions only, so node can run the tests directly.
import { z } from "zod";
import { masters, services } from "../data/salon.ts";

export const timeWindows = ["morning", "day", "evening"] as const;
export type TimeWindow = (typeof timeWindows)[number];

export type BookingField = "name" | "phone" | "services" | "master" | "date" | "timeWindow" | "comment" | "consent";

export type BookingData = {
  name: string;
  phone: string;
  services: string[];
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
  services: "Оберіть щонайменше одну послугу",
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

const serviceIds = new Set(services.map((s) => s.id));
const masterIds = new Set(masters.map((m) => m.id));

/** `now` is injected for deterministic tests. */
export const bookingSchema = (now: Date) => {
  // ponytail: compares with UTC today minus one day so Kyiv "today" is never rejected on a UTC server.
  const earliest = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  return z.object({
    name: z.string(messages.name).trim().min(2, messages.name).max(80, messages.name),
    phone: z.string(messages.phone).transform((v, ctx) => {
      const phone = normalizePhone(v.trim());
      if (!phone) ctx.addIssue({ code: "custom", message: messages.phone, input: v });
      return phone ?? "";
    }),
    services: z
      .array(z.string().refine((id) => serviceIds.has(id), messages.services), messages.services)
      .min(1, messages.services)
      .max(serviceIds.size, messages.services)
      .transform((ids) => [...new Set(ids)]),
    // Empty master means "any".
    master: z
      .string(messages.master)
      .trim()
      .default("")
      .refine((id) => id === "" || masterIds.has(id), messages.master),
    date: z
      .string(messages.date)
      .trim()
      .default("")
      .refine((d) => d === "" || (/^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && d >= earliest), messages.date),
    timeWindow: z.enum(["", ...timeWindows], messages.timeWindow).default(""),
    comment: z.string(messages.comment).trim().max(500, messages.comment).default(""),
    consent: z.literal(true, messages.consent),
  });
};

/** Validates raw form or JSON input into `BookingData`, with one Ukrainian message per field. */
export function validateBooking(raw: unknown, now: Date = new Date()): BookingResult {
  const result = bookingSchema(now).safeParse(raw);
  if (result.success) {
    const { name, phone, services, master, date, timeWindow, comment } = result.data;
    return { ok: true, data: { name, phone, services, master, date, timeWindow, comment } };
  }
  const errors: Partial<Record<BookingField, string>> = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as BookingField;
    errors[key] ??= issue.message;
  }
  return { ok: false, errors };
}
