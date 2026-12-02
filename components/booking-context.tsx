"use client";

import { createContext, useCallback, useContext, useState } from "react";

export type BookingOrigin = "quiz" | "chat" | "manual";

/** Values a caller can prefill. Only the keys that are present are changed. */
export type BookingFill = { services?: string[]; master?: string; date?: string; timeWindow?: string; comment?: string };

export type BookingFillKey = keyof BookingFill;

type BookingState = {
  services: string[];
  master?: string;
  date?: string;
  timeWindow?: string;
  comment?: string;
  origin?: BookingOrigin;
  /** Fields set by the latest `fill`, for the highlight. */
  filled: BookingFillKey[];
  /** Increments on every `fill` (even with identical values), so the form can react to each call. */
  version: number;
};

type BookingContextValue = BookingState & { fill: (partial: BookingFill, origin?: BookingOrigin) => void };

const sourcePrefix: Record<BookingOrigin, string> = { quiz: "Джерело: квіз", chat: "Джерело: чат", manual: "" };

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BookingState>({ services: [], filled: [], version: 0 });

  const fill = useCallback((partial: BookingFill, origin: BookingOrigin = "manual") => {
    const prefix = sourcePrefix[origin];
    // The origin prefix goes into the comment (the Sheet has no source column for it).
    const comment = prefix ? [prefix, partial.comment].filter(Boolean).join("\n") : partial.comment;
    const next: BookingFill = { ...partial, comment };
    if (comment === undefined) delete next.comment;
    const filled = (Object.keys(next) as BookingFillKey[]).filter((k) => next[k] !== undefined);
    setState((s) => ({ ...s, ...next, origin, filled, version: s.version + 1 }));
  }, []);

  return <BookingContext.Provider value={{ ...state, fill }}>{children}</BookingContext.Provider>;
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
