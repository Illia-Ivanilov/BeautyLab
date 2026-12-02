import { settings } from "@/data/salon";
import { footer } from "@/data/site";

const hours = settings.hours.map((h) => `${h.label} ${h.opens}–${h.closes}`).join(", ");

export default function Footer() {
  return (
    <footer className="on-dark bg-espresso px-5 pt-16 pb-28 text-ivory md:px-10 md:pb-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:justify-between">
        <p className="font-serif text-5xl md:text-7xl">Beauty Lab</p>
        <address className="flex flex-col gap-2 text-sm not-italic text-ivory/80">
          <span>{settings.address}</span>
          <span>{hours}</span>
          <ul className="mt-4 flex gap-6">
            {footer.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </address>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-2 border-t border-ivory/20 pt-6 text-xs text-ivory/70 md:flex-row md:justify-between">
        <p>{footer.copyright}</p>
        <a href={footer.credits.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
          {footer.credits.label}
        </a>
      </div>
    </footer>
  );
}
