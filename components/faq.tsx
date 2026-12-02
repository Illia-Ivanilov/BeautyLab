"use client";

import { useId, useState } from "react";
import { faq } from "@/data/salon";
import { faqSection } from "@/data/site";

export default function Faq() {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-4xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">— {faqSection.label}</p>
      <h2 id="faq-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
        {faqSection.title}
      </h2>
      <div className="mt-10 border-t border-espresso/20">
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className="border-b border-espresso/20">
              <h3>
                <button
                  type="button"
                  id={`${uid}-btn-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${uid}-panel-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left font-serif text-xl md:text-2xl"
                >
                  {item.q}
                  <span aria-hidden className={`shrink-0 text-2xl transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </button>
              </h3>
              {/* grid-rows 0fr to 1fr animates to the content's natural height; inert keeps the closed answer out of the tab order. */}
              <div
                id={`${uid}-panel-${i}`}
                role="region"
                aria-labelledby={`${uid}-btn-${i}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden text-sm leading-relaxed text-muted">
                  <span className="block pb-5">{item.a}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
