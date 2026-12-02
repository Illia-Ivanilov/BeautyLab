import Image from "next/image";
import BookButton from "@/components/book-button";
import { masters, yearsLabel, type Master } from "@/data/salon";
import { mastersSection } from "@/data/site";

// The only place that knows about portraits: set `image` in data/salon.ts (e.g. "/images/master-olena.jpg") to replace the placeholder.
function Portrait({ master }: { master: Master }) {
  if (master.image) {
    return (
      <Image
        src={master.image}
        alt={`${master.name}, ${master.role.toLowerCase()}`}
        fill
        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
        className="photo-grade object-cover transition-transform duration-700 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.04]"
      />
    );
  }
  const initials = master.name
    .split(" ")
    .map((w) => w[0])
    .join("");
  return (
    <div
      aria-hidden
      className="flex size-full items-center justify-center bg-gradient-to-b from-blush to-sand font-serif text-6xl text-espresso/40 transition-transform duration-700 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.04]"
    >
      {initials}
    </div>
  );
}

export default function Masters() {
  return (
    <section id="masters" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">— {mastersSection.label}</p>
      <h2 className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">{mastersSection.title}</h2>
      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {masters.map((m) => (
          <li key={m.id} className="group">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-sand">
              <Portrait master={m} />
            </div>
            <h3 className="mt-5 font-serif text-2xl">{m.name}</h3>
            <p className="text-sm text-muted">
              {m.role} · {yearsLabel(m.years)}
            </p>
            <blockquote className="mt-3 text-sm italic">«{m.quote}»</blockquote>
            {/* Always visible on touch; slides in on hover or keyboard focus where hover exists. */}
            <BookButton
              fill={{ master: m.id }}
              className="mt-4 inline-flex min-h-11 items-center justify-center border border-espresso px-5 text-sm transition duration-300 motion-reduce:transition-none [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
            >
              Записатися до майстра
            </BookButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
