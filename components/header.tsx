"use client";

import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { bookingHref, nav } from "@/data/site";
import { freezeScroll } from "@/lib/lenis";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 80);
    setHidden(y > prev && y > 80);
  });

  // Freeze page scroll under the full-screen menu; close on Esc.
  useEffect(() => {
    if (!open) return;
    freezeScroll(true);
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.code === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      freezeScroll(false);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const bar = scrolled || open ? "bg-ivory/90 backdrop-blur-md border-espresso/15" : "border-transparent";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color] duration-300 motion-reduce:transition-none ${bar} ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#" className="inline-flex min-h-11 items-center font-serif text-2xl">
          Beauty Lab
        </a>
        <nav aria-label="Основна навігація" className="hidden items-center gap-5 text-sm xl:flex xl:gap-8">
          {nav.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center hover:text-muted">
              {l.label}
            </a>
          ))}
          <a href={bookingHref} className="inline-flex min-h-11 items-center bg-espresso px-6 text-ivory">
            Записатися
          </a>
        </nav>
        <button
          type="button"
          className="-mr-3 flex size-11 flex-col items-center justify-center gap-1.5 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Закрити меню" : "Відкрити меню"}
          onClick={() => setOpen(!open)}
        >
          <span
            className={`h-px w-6 bg-espresso transition-transform motion-reduce:transition-none ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-espresso transition-transform motion-reduce:transition-none ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Мобільна навігація"
          className="fixed inset-x-0 top-16 flex h-[calc(100dvh-4rem)] flex-col gap-5 overflow-y-auto overscroll-contain md:top-20 md:h-[calc(100dvh-5rem)] xl:hidden bg-ivory px-5 pt-10 pb-10"
        >
          {[...nav, { label: "Записатися", href: bookingHref }].map((l) => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="font-serif text-4xl sm:text-5xl">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
