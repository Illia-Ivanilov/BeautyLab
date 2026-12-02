"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { masters } from "@/data/masters";
import { services } from "@/data/services";
import { bookingSection as t, telegramBotUrl } from "@/data/site";
import { formatPhone, validateBooking, type BookingField } from "@/lib/booking";

type Status = "idle" | "submitting" | "success" | "error";
type Errors = Partial<Record<BookingField, string>>;

const serviceIds = services.map((s) => s.id);
const masterIds = masters.map((m) => m.id);
const fieldOrder: BookingField[] = ["name", "phone", "service", "master", "date", "timeWindow", "comment", "consent"];

const field = "mt-2 block min-h-12 w-full border border-espresso/30 bg-ivory px-4 text-base aria-[invalid=true]:border-red-800";
const labelCls = "block text-sm";

// Local calendar date for the date input's `min`.
const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export default function BookingForm() {
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const fromQuery = (key: string, ids: string[]) => {
    const v = params.get(key);
    return v && ids.includes(v) ? v : "";
  };
  const query = params.toString();

  const [service, setService] = useState(fromQuery("service", serviceIds));
  const [master, setMaster] = useState(fromQuery("master", masterIds));
  // Clicking a "Записатися" link while on the page changes the params: re-sync during render (no effect needed).
  const [seenQuery, setSeenQuery] = useState(query);
  if (seenQuery !== query) {
    setSeenQuery(query);
    setService(fromQuery("service", serviceIds) || service);
    setMaster(fromQuery("master", masterIds) || master);
  }

  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const errorKeys = fieldOrder.filter((k) => errors[k]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = {
      name: form.get("name"),
      phone,
      service,
      master,
      date: form.get("date"),
      timeWindow: form.get("timeWindow"),
      comment: form.get("comment"),
      consent: form.get("consent") === "on",
      website: form.get("website"),
    };
    const result = validateBooking(body, { serviceIds, masterIds, now: new Date() });
    if (!result.ok) {
      setErrors(result.errors);
      const first = fieldOrder.find((k) => result.errors[k]);
      if (first) document.getElementById(`bk-${first}`)?.focus();
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-6 border border-espresso/20 bg-ivory p-8 md:p-10">
        <svg viewBox="0 0 48 48" className="size-14 text-espresso" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <motion.circle cx="24" cy="24" r="22" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 0.7 }} />
          <motion.path d="M14 25l7 7 13-15" initial={{ pathLength: reduce ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : 0.5 }} />
        </svg>
        <p className="font-serif text-3xl leading-tight">{t.success}</p>
      </div>
    );
  }

  const describe = (k: BookingField) => (errors[k] ? `bk-${k}-error` : undefined);
  const err = (k: BookingField) =>
    errors[k] && (
      <p id={`bk-${k}-error`} className="mt-1 text-sm text-red-800">
        {errors[k]}
      </p>
    );
  const invalid = (k: BookingField) => ({ id: `bk-${k}`, "aria-invalid": !!errors[k], "aria-describedby": describe(k) });

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 border border-espresso/20 bg-ivory p-6 md:p-10">
      {errorKeys.length > 0 && (
        <p role="alert" className="text-sm text-red-800">
          {t.summary}
        </p>
      )}

      <div>
        <label htmlFor="bk-name" className={labelCls}>Ім&apos;я *</label>
        <input {...invalid("name")} name="name" type="text" autoComplete="given-name" maxLength={80} className={field} />
        {err("name")}
      </div>

      <div>
        <label htmlFor="bk-phone" className={labelCls}>Телефон *</label>
        <input
          {...invalid("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+380 XX XXX XX XX"
          value={phone}
          onChange={(e) => setPhone(formatPhone(e.target.value))}
          className={field}
        />
        {err("phone")}
      </div>

      <div>
        <label htmlFor="bk-service" className={labelCls}>Послуга *</label>
        <select {...invalid("service")} name="service" value={service} onChange={(e) => setService(e.target.value)} className={field}>
          <option value="">Оберіть послугу</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        {err("service")}
      </div>

      <div>
        <label htmlFor="bk-master" className={labelCls}>Майстер</label>
        <select {...invalid("master")} name="master" value={master} onChange={(e) => setMaster(e.target.value)} className={field}>
          <option value="">{t.anyMaster}</option>
          {masters.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
        {err("master")}
      </div>

      <div className="grid gap-5 sm:max-md:grid-cols-2 lg:grid-cols-2">
        <div>
          <label htmlFor="bk-date" className={labelCls}>Бажана дата</label>
          <input {...invalid("date")} name="date" type="date" min={today()} className={field} />
          {err("date")}
        </div>
        <div>
          <label htmlFor="bk-timeWindow" className={labelCls}>Бажаний час</label>
          <select {...invalid("timeWindow")} name="timeWindow" defaultValue="" className={field}>
            <option value="">Будь-який</option>
            {t.timeWindows.map((w) => (
              <option key={w.value} value={w.value}>
                {w.label}
              </option>
            ))}
          </select>
          {err("timeWindow")}
        </div>
      </div>

      <div>
        <label htmlFor="bk-comment" className={labelCls}>Коментар</label>
        <textarea {...invalid("comment")} name="comment" rows={3} maxLength={500} className={`${field} py-3`} />
        {err("comment")}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Сайт
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input {...invalid("consent")} name="consent" type="checkbox" className="size-5 accent-espresso" />
          {t.consent} *
        </label>
        {err("consent")}
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-800">
          {t.error}{" "}
          <a href={telegramBotUrl} className="underline underline-offset-4">
            {t.errorLink}
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 items-center justify-center gap-3 bg-espresso px-8 text-ivory disabled:opacity-70"
      >
        {status === "submitting" && (
          <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory motion-reduce:animate-none" />
        )}
        {t.submit}
      </button>
    </form>
  );
}
