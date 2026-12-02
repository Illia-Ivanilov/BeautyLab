import type Lenis from "lenis";

// Holder for the lazily created instance; type-only import keeps Lenis out of callers' bundles.
let current: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  current = lenis;
};

/** Freezes (true) or resumes (false) smooth scrolling, e.g. under an open menu or dialog. No-op without Lenis. */
export const freezeScroll = (frozen: boolean) => {
  if (frozen) current?.stop();
  else current?.start();
};
