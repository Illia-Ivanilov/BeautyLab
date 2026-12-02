"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { stats } from "@/data/site";

const format = (n: number, decimals: number) =>
  decimals ? n.toFixed(decimals) : Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, " ");

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const decimals = Number.isInteger(value) ? 0 : 1;
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!started.current) el.textContent = format(0, decimals) + suffix;
    if (!inView) return;
    started.current = true;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => (el.textContent = format(v, decimals) + suffix),
    });
    return () => controls.stop();
  }, [inView, reduce, value, suffix, decimals]);

  // Server HTML holds the final value, so no-JS and reduced-motion users see real numbers.
  return (
    <span ref={ref} className="font-serif text-5xl md:text-6xl">
      {format(value, decimals) + suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section aria-label="Салон у цифрах" className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end border-t border-espresso/15 pt-5">
            <dt className="mt-2 text-sm text-muted">{s.label}</dt>
            <dd>
              <Counter value={s.value} suffix={s.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
