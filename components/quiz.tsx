"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { quiz } from "@/data/quiz";

// Same height as the flow's first screen, so loading it does not shift the page.
const QuizFlow = dynamic(() => import("@/components/quiz-flow"), {
  ssr: false,
  loading: () => <div aria-hidden className="min-h-[60rem] sm:min-h-[34rem]" />,
});

export default function Quiz() {
  const ref = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);

  // Load the quiz code shortly before the section scrolls into view.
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

  return (
    <section ref={ref} id="quiz" aria-labelledby="quiz-title" className="scroll-mt-20 bg-sand px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-center text-xs tracking-[0.2em] text-muted uppercase">— {quiz.label}</p>
        <h2 id="quiz-title" className="mt-6 mb-10 text-center font-serif text-4xl leading-[1.05] md:text-5xl">
          {quiz.title}
        </h2>
        {near ? <QuizFlow /> : <div aria-hidden className="min-h-[60rem] sm:min-h-[34rem]" />}
      </div>
    </section>
  );
}
