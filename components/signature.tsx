import Image from "next/image";
import BookButton from "@/components/book-button";
import { categories, featuredIds, formatPrice, services } from "@/data/salon";
import { signature } from "@/data/site";

const featured = featuredIds.map((id) => services.find((s) => s.id === id)!);

export default function Signature() {
  return (
    <section aria-labelledby="signature-title" className="on-dark bg-espresso py-16 text-ivory md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <p className="text-xs tracking-[0.2em] text-ivory/60 uppercase">— {signature.label}</p>
        <h2 id="signature-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
          {signature.title}
        </h2>
      </div>
      <ul className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-10 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible">
        {featured.map((s) => {
          const category = categories.find((c) => c.id === s.category)!;
          return (
            <li key={s.id} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-auto">
              <article className="flex h-full flex-col">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-sand/10">
                  <Image
                    src={s.featuredImage ?? category.image}
                    alt={s.featuredImage ? (s.featuredImageAlt ?? "") : category.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 380px, 78vw"
                    className="photo-grade object-cover"
                  />
                </div>
                <h3 className="mt-6 font-serif text-3xl">{s.name}</h3>
                <p className="mt-2 text-sm text-ivory/70">{s.benefit}</p>
                <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                  <span className="font-serif text-2xl">{formatPrice(s.priceFrom)}</span>
                  <BookButton
                    fill={{ services: [s.id] }}
                    aria-label={`Записатися: ${s.name}`}
                    className="inline-flex min-h-11 items-center justify-center border border-ivory/60 px-5 text-sm"
                  >
                    Записатися
                  </BookButton>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
