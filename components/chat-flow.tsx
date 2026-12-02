"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useBooking } from "@/components/booking-context";
import type { Incoming } from "@/components/ask";
import { chat, telegramBotUrl } from "@/data/site";
import type { ChatPrefill } from "@/lib/chat";
import { localAnswer, type ChipId } from "@/lib/chat-local";

const MAX = 300;
const WELCOME_ID = 0;

type Action = "booking" | "fill" | "handoff" | "error";
type Msg = { id: number; role: "user" | "assistant"; text: string; animate?: boolean; action?: Action; prefill?: ChatPrefill; failed?: boolean };

// Same box as the placeholder in components/ask.tsx.
const cardBox = "h-[38rem] rounded-t-[7rem] border border-gold bg-ivory md:rounded-t-[10rem]";
const button = "inline-flex min-h-11 items-center justify-center px-5 text-sm";

function Dots() {
  return (
    <div role="status" className="flex h-5 items-center gap-1.5">
      <span className="sr-only">{chat.typing}</span>
      {[0, 1, 2].map((i) => (
        <span key={i} aria-hidden className="size-1.5 animate-pulse rounded-full bg-muted motion-reduce:animate-none" style={{ animationDelay: `${i * 200}ms` }} />
      ))}
    </div>
  );
}

function Bubble({ msg, reduce, tick, onFill }: { msg: Msg; reduce: boolean; tick: () => void; onFill: (p?: ChatPrefill) => void }) {
  const mine = msg.role === "user";
  const typewriter = !mine && !!msg.animate && !reduce;
  const [shown, setShown] = useState(typewriter ? 0 : msg.text.length);

  useEffect(() => {
    if (!typewriter) return;
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(msg.text.length, n + 2);
      setShown(n);
      tick();
      if (n >= msg.text.length) clearInterval(id);
    }, 20);
    return () => clearInterval(id);
  }, [typewriter, msg.text, tick]);

  const done = shown >= msg.text.length;
  const showFill = msg.action === "booking" || msg.action === "fill" || msg.action === "error";
  const showTelegram = msg.action === "handoff" || msg.action === "error";

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex flex-col ${mine ? "items-end" : "items-start"}`}
    >
      <div className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${mine ? "bg-espresso text-ivory" : "bg-sand"}`}>
        {/* The full text is read once by screen readers; the visible text types out silently. */}
        <span className="sr-only">{msg.text}</span>
        <span aria-hidden className="whitespace-pre-line">
          {msg.text.slice(0, shown)}
        </span>
      </div>
      {done && (showFill || showTelegram) && (
        <div className="mt-2 flex flex-wrap gap-2">
          {showFill && (
            <button type="button" onClick={() => onFill(msg.prefill)} className={`${button} bg-espresso text-ivory`}>
              {chat.fillForm}
            </button>
          )}
          {showTelegram && (
            <a href={telegramBotUrl} target="_blank" rel="noopener noreferrer" className={`${button} border border-espresso`}>
              {chat.telegram}
            </a>
          )}
        </div>
      )}
    </motion.li>
  );
}

export default function ChatFlow({ incoming }: { incoming: Incoming | null }) {
  const reduce = useReducedMotion() ?? false;
  const booking = useBooking();
  const [messages, setMessages] = useState<Msg[]>([{ id: WELCOME_ID, role: "assistant", text: chat.welcome }]);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const log = useRef<Msg[]>(messages); // current list, readable inside async callbacks
  const nextId = useRef(1);
  const busyRef = useRef(false);
  const refocus = useRef(false);
  const handled = useRef<number | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Scrolls the message list only, never the page.
  const scrollEnd = useCallback((smooth: boolean) => {
    const el = listRef.current;
    el?.scrollTo({ top: el.scrollHeight, behavior: smooth && !reduce ? "smooth" : "auto" });
  }, [reduce]);
  const tick = useCallback(() => scrollEnd(false), [scrollEnd]);

  const push = (msg: Omit<Msg, "id">) => {
    log.current = [...log.current, { ...msg, id: nextId.current++ }];
    setMessages(log.current);
  };

  useEffect(() => scrollEnd(true), [messages, busy, scrollEnd]);
  useEffect(() => {
    if (!busy && refocus.current) {
      refocus.current = false;
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [busy]);

  const send = useCallback(async (raw: string) => {
    const text = raw.trim().slice(0, MAX);
    if (!text || busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    push({ role: "user", text });
    // The welcome and failed turns are not part of the conversation the server sees; the server also caps the history.
    const messages = log.current
      .filter((m) => m.id !== WELCOME_ID && !m.failed)
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.text.slice(0, MAX) }));
    try {
      const res = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages }) });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; reply?: string; intent?: string; prefill?: ChatPrefill } | null;
      if (res.ok && data?.ok && typeof data.reply === "string") {
        const action: Action | undefined = data.intent === "booking" ? "fill" : data.intent === "handoff" ? "handoff" : undefined;
        push({ role: "assistant", text: data.reply, animate: true, action, prefill: data.prefill });
      } else {
        push({ role: "assistant", text: res.status === 429 ? chat.rateLimited : chat.error, animate: true, action: "error", failed: true });
      }
    } catch {
      push({ role: "assistant", text: chat.error, animate: true, action: "error", failed: true });
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
    // `push` only touches refs and a state setter.
     
  }, []);

  // Question from the quiz result: sent as if the visitor had typed it (simpler than prefilling the input).
  useEffect(() => {
    if (!incoming || handled.current === incoming.id) return;
    handled.current = incoming.id;
    void send(incoming.question);
  }, [incoming, send]);

  const chip = (id: ChipId, label: string) => {
    const answer = localAnswer(id);
    push({ role: "user", text: label });
    push({ role: "assistant", text: answer.text, animate: true, action: answer.action === "booking" ? "booking" : undefined });
    if (answer.action === "quiz") document.getElementById("quiz")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const fill = (p?: ChatPrefill) =>
    booking.fill(
      {
        ...(p?.services?.length ? { services: p.services } : {}),
        master: p?.master,
        date: p?.date,
        timeWindow: p?.timeWindow,
        comment: "",
      },
      "chat",
    );

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col overflow-hidden ${cardBox}`}
    >
      <header className="flex flex-col items-center gap-2 border-b border-gold/40 bg-sand px-5 pt-10 pb-4 text-center">
        <span aria-hidden className="flex size-12 items-center justify-center rounded-full border border-gold bg-ivory font-serif text-xl">
          BL
        </span>
        <p className="font-serif text-xl leading-tight">{chat.header}</p>
      </header>

      {/* data-lenis-prevent: wheel and touch scroll the list, not the page. */}
      <ul
        ref={listRef}
        data-lenis-prevent
        role="log"
        aria-live="polite"
        aria-label={chat.header}
        tabIndex={0}
        className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-5 py-4"
      >
        {messages.map((m) => (
          <Bubble key={m.id} msg={m} reduce={reduce} tick={tick} onFill={fill} />
        ))}
        {busy && (
          <li className="flex">
            <div className="bg-sand px-4 py-3">
              <Dots />
            </div>
          </li>
        )}
      </ul>

      <div className="flex gap-2 overflow-x-auto px-5 pb-3 md:flex-wrap">
        {chat.chips.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => chip(c.id, c.label)}
            className="inline-flex min-h-11 shrink-0 items-center border border-espresso/30 px-4 text-sm whitespace-nowrap transition-transform duration-200 motion-reduce:transition-none [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:motion-reduce:hover:translate-y-0"
          >
            {c.label}
          </button>
        ))}
      </div>

      <form
        className="border-t border-gold/40 px-5 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!input.trim() || busy) return;
          refocus.current = true;
          const text = input;
          setInput("");
          void send(text);
        }}
      >
        {input.length >= 250 && (
          <p className="mb-1 text-right text-xs text-muted" aria-hidden>
            {input.length}/{MAX}
          </p>
        )}
        <div className="flex gap-2">
          <label htmlFor="chat-input" className="sr-only">
            {chat.inputLabel}
          </label>
          <input
            id="chat-input"
            ref={inputRef}
            type="text"
            value={input}
            maxLength={MAX}
            disabled={busy}
            autoComplete="off"
            placeholder={chat.placeholder}
            onChange={(e) => setInput(e.target.value)}
            className="min-h-11 min-w-0 flex-1 border border-espresso/30 bg-ivory px-3 text-base disabled:opacity-60"
          />
          <button type="submit" disabled={busy || !input.trim()} className={`${button} bg-espresso text-ivory disabled:opacity-40`}>
            {chat.send}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
