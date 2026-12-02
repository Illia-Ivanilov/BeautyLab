"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import GalleryPhoto from "@/components/gallery-photo";
import type { GalleryItem } from "@/data/gallery";

type Props = { items: GalleryItem[]; index: number; onIndex: (i: number) => void; onClose: () => void };

const btn = "flex size-11 items-center justify-center border border-ivory/50 text-ivory text-xl";

export default function Lightbox({ items, index, onIndex, onClose }: Props) {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const ref = useRef<HTMLDivElement>(null);
  const item = items[index];
  const go = (step: number) => onIndex((index + step + items.length) % items.length);

  // Focus moves in on open and returns to the opener on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button")?.focus();
    return () => opener?.focus();
  }, []);

  useEffect(() => {
    lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
    };
  }, [lenis]);

  const onKeyDown = (ev: React.KeyboardEvent) => {
    if (ev.key === "Escape") onClose();
    else if (ev.key === "ArrowLeft") go(-1);
    else if (ev.key === "ArrowRight") go(1);
    else if (ev.key === "Tab") {
      // Trap focus among the three buttons.
      const focusable = ref.current!.querySelectorAll<HTMLElement>("button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    }
  };

  const [w, h] = item.ratio.split("/").map(Number);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Перегляд фото"
      onKeyDown={onKeyDown}
      onClick={(ev) => ev.target === ev.currentTarget && onClose()}
      initial={{ opacity: reduce ? 1 : 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-espresso/95 p-4"
    >
      <button type="button" onClick={onClose} aria-label="Закрити" className={`${btn} absolute top-4 right-4`}>
        ✕
      </button>
      <div className="relative overflow-hidden" style={{ aspectRatio: `${w} / ${h}`, width: `min(92vw, calc(70dvh * ${w / h}))` }}>
        <GalleryPhoto item={item} sizes="(min-width: 1024px) 600px, 92vw" />
      </div>
      <p aria-live="polite" className="max-w-md text-center text-sm text-ivory/80">
        {item.alt} · {index + 1} / {items.length}
      </p>
      <div className="flex gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Попереднє фото" className={btn}>
          ←
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Наступне фото" className={btn}>
          →
        </button>
      </div>
    </motion.div>
  );
}
