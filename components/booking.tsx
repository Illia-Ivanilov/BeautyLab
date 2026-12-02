import { Suspense } from "react";
import BookingForm from "@/components/booking-form";
import { bookingSection as t, footer } from "@/data/site";

export default function Booking() {
  return (
    <section id="booking" aria-labelledby="booking-title" className="scroll-mt-20 bg-sand px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p className="text-xs tracking-[0.2em] text-muted uppercase">— {t.label}</p>
          <h2 id="booking-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
            {t.title}
          </h2>
          <p className="mt-6 max-w-md text-muted">{t.text}</p>
          <address className="mt-8 flex flex-col gap-4 not-italic">
            <span>{footer.address}</span>
            <ul>
              {t.hoursRows.map((r) => (
                <li key={r.days} className="flex max-w-xs justify-between border-b border-espresso/15 py-2 text-sm">
                  <span>{r.days}</span>
                  <span>{r.time}</span>
                </li>
              ))}
            </ul>
            <a href={t.phone.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {t.phone.label}
            </a>
          </address>
          {/* Styled placeholder, no map provider or API key. */}
          <div
            role="img"
            aria-label={`Карта: ${footer.address}`}
            className="relative mt-8 hidden aspect-[16/9] max-w-md overflow-hidden border border-espresso/20 bg-blush/50 md:block"
          >
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(var(--color-espresso)_1px,transparent_1px),linear-gradient(90deg,var(--color-espresso)_1px,transparent_1px)] bg-[size:40px_40px] opacity-10"
            />
            <div aria-hidden className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2">
              <span className="size-4 rounded-full bg-espresso ring-8 ring-espresso/15" />
              <span className="bg-ivory px-3 py-1 text-xs">{t.mapLabel}</span>
            </div>
          </div>
        </div>
        {/* useSearchParams needs a Suspense boundary so the page can stay static. */}
        <Suspense>
          <BookingForm />
        </Suspense>
      </div>
    </section>
  );
}
