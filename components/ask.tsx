"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { askSection as t } from "@/data/site";

// Same size as the chat card (keep in sync with components/chat-flow.tsx), so loading it does not shift the page.
const cardBox = "h-[38rem] rounded-t-[7rem] border border-gold bg-ivory md:rounded-t-[10rem]";

const ChatFlow = dynamic(() => import("@/components/chat-flow"), {
  ssr: false,
  loading: () => <div aria-hidden className={cardBox} />,
});

export type Incoming = { question: string; id: number };

export default function Ask() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [incoming, setIncoming] = useState<Incoming | null>(null);

  // Load the chat code shortly before the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return setNear(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Listened for here, not in the lazy chat, so a question from the quiz is not lost while the chat code loads.
  useEffect(() => {
    const onAsk = (e: Event) => {
      const question = (e as CustomEvent<{ question?: unknown }>).detail?.question;
      if (typeof question !== "string") return;
      setNear(true);
      setIncoming({ question, id: Date.now() });
    };
    window.addEventListener("quiz-ask", onAsk);
    return () => window.removeEventListener("quiz-ask", onAsk);
  }, []);

  return (
    <section ref={ref} id="ask" aria-labelledby="ask-title" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <div>
          <p className="text-xs tracking-[0.2em] text-muted uppercase">— {t.label}</p>
          <h2 id="ask-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
            {t.title}
          </h2>
          <p className="mt-6 max-w-md text-muted">{t.text}</p>
          <p className="mt-8 max-w-md border-l border-gold pl-4 text-sm text-muted">{t.note}</p>
        </div>
        {near ? <ChatFlow incoming={incoming} /> : <div aria-hidden className={cardBox} />}
      </div>
    </section>
  );
}
