"use client";

import { useBooking, type BookingFill } from "@/components/booking-context";

/** Prefills the booking form; the form itself scrolls into view and highlights the filled fields. */
export default function BookButton({
  fill,
  className,
  "aria-label": ariaLabel,
  children,
}: {
  fill: BookingFill;
  className?: string;
  "aria-label"?: string;
  children: React.ReactNode;
}) {
  const booking = useBooking();
  return (
    <button type="button" aria-label={ariaLabel} onClick={() => booking.fill(fill, "manual")} className={className}>
      {children}
    </button>
  );
}
