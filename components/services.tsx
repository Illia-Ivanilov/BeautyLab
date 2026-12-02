"use client";

import Image from "next/image";
import BookButton from "@/components/book-button";
import { useId, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { categories, formatDuration, formatPrice, services, type CategoryId } from "@/data/salon";
import { servicesSection } from "@/data/site";

export default function Services() {
  const uid = useId();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<CategoryId>("nails");
  const [openId, setOpenId] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const category = categories.find((c) => c.id === active)!;
  const rows = services.filter((s) => s.category === active);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const next = e.key === "Home" ? 0 : e.key === "End" ? categories.length - 1 : (i + step + categories.length) % categories.length;
    setActive(categories[next].id);
    setOpenId(null);
    document.getElementById(`${uid}-tab-${categories[next].id}`)?.focus();
  };

  // Cursor preview is mouse-only; touch users get the tap-to-expand row instead.
  const onPointer = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 24);
    y.set(e.clientY - 120);
    setPreview(true);
  };

  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">— {servicesSection.label}</p>
      <h2 className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">{servicesSection.title}</h2>

      <div role="tablist" aria-label="Категорії послуг" className="mt-10 flex flex-wrap gap-x-8 border-b border-espresso/15">
        {categories.map((c, i) => (
          <button
            key={c.id}
            id={`${uid}-tab-${c.id}`}
            role="tab"
            type="button"
            aria-selected={c.id === active}
            aria-controls={`${uid}-panel`}
            tabIndex={c.id === active ? 0 : -1}
            onClick={() => {
              setActive(c.id);
              setOpenId(null);
            }}
            onKeyDown={(e) => onTabKey(e, i)}
            className={`-mb-px min-h-12 border-b-2 py-2 font-serif text-2xl md:text-3xl ${
              c.id === active ? "border-espresso" : "border-transparent text-muted"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div
        id={`${uid}-panel`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${active}`}
        onPointerEnter={onPointer}
        onPointerMove={onPointer}
        onPointerLeave={() => setPreview(false)}
      >
        <ul>
        {rows.map((s) => {
          const open = openId === s.id;
          return (
            <li key={s.id} className="border-b border-espresso/15 py-4 md:py-5">
              <div className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 md:grid-cols-[1.2fr_2fr_auto_auto_auto] md:gap-x-8">
                <h3 className="font-serif text-2xl md:text-3xl">
                  {/* The expander only exists on mobile; on desktop the description is always visible. */}
                  <span className="hidden md:inline">{s.name}</span>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${uid}-${s.id}`}
                    onClick={() => setOpenId(open ? null : s.id)}
                    className="flex min-h-11 w-full items-center gap-3 text-left md:hidden"
                  >
                    {s.name}
                    <span aria-hidden className={`text-lg text-muted md:hidden ${open ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                </h3>
                <p className="hidden text-sm text-muted md:block">{s.description}</p>
                <span className="col-start-1 row-start-2 text-sm text-muted md:col-auto md:row-auto">{formatDuration(s.duration)}</span>
                <span className="col-start-2 row-start-1 text-right font-serif text-xl whitespace-nowrap md:col-auto md:row-auto md:text-2xl">{formatPrice(s.priceFrom)}</span>
                <BookButton
                  fill={{ services: [s.id] }}
                  aria-label={`Записатися: ${s.name}`}
                  className="col-span-2 mt-3 inline-flex min-h-11 items-center justify-center border border-espresso px-5 text-sm md:col-span-1 md:mt-0"
                >
                  Записатися
                </BookButton>
              </div>
              <div id={`${uid}-${s.id}`} className={`mt-3 gap-4 md:hidden ${open ? "grid grid-cols-[1fr_6rem]" : "hidden"}`}>
                <p className="text-sm text-muted">{s.description}</p>
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-sand">
                  <Image src={category.image} alt="" fill sizes="96px" className="photo-grade object-cover" />
                </div>
              </div>
            </li>
          );
        })}
        </ul>
      </div>
      <p className="mt-6 text-sm text-muted">{servicesSection.note}</p>

      {/* Desktop-only floating preview; decorative, so empty alt. */}
      {preview && (
        <motion.div
          aria-hidden
          style={{ x, y }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="pointer-events-none fixed top-0 left-0 z-40 hidden aspect-[3/4] w-48 overflow-hidden rounded-t-full bg-sand md:block"
        >
          <Image src={category.image} alt="" fill sizes="192px" className="photo-grade object-cover" />
        </motion.div>
      )}
    </section>
  );
}
