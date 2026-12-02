"use client";

import { useEffect } from "react";
import { setLenis } from "@/lib/lenis";

// Lenis is imported on demand so it stays out of the initial bundle. Skipped on touch devices
// (native scrolling is better there) and for users who prefer reduced motion.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let instance: { destroy: () => void } | undefined;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true });
      instance = lenis;
      setLenis(lenis);
    });
    return () => {
      cancelled = true;
      setLenis(null);
      instance?.destroy();
    };
  }, []);
  return null;
}
