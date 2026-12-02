"use client";

import { useEffect, useState } from "react";
import { bookingHref, mobileBar, telegramBotUrl } from "@/data/site";

// Under the header's full-screen menu (z-50), so it is covered while the menu is open.
// Slides away while the booking section is on screen, where it would only duplicate the form.
export default function MobileBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const booking = document.getElementById("booking");
    if (!booking) return;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(booking);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-espresso/15 bg-ivory/90 px-5 py-3 backdrop-blur-md transition-transform duration-300 motion-reduce:transition-none md:hidden ${hidden ? "translate-y-full" : ""}`}
    >
      <a href={bookingHref} className="inline-flex min-h-12 flex-1 items-center justify-center bg-espresso text-ivory">
        {mobileBar.book}
      </a>
      <a
        href={telegramBotUrl}
        aria-label={mobileBar.telegram}
        className="inline-flex size-12 shrink-0 items-center justify-center border border-espresso"
      >
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
          <path d="M21 4 3 11l6 2 2 6 3-4 4 3 3-14ZM9 13l8-6" />
        </svg>
      </a>
    </div>
  );
}
