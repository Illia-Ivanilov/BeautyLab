import { reviews } from "@/data/reviews";
import { reviewsSection } from "@/data/site";

export default function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-20 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <p className="text-xs tracking-[0.2em] text-muted uppercase">— {reviewsSection.label}</p>
        <h2 id="reviews-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
          {reviewsSection.title}
        </h2>
      </div>
      {/* Swipeable scroll-snap row on mobile, grid from md. */}
      <ul tabIndex={0} aria-label={reviewsSection.title} className="mx-auto mt-10 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-10 lg:grid-cols-3">
        {reviews.map((r) => (
          <li key={r.name} className="w-[82%] shrink-0 snap-start sm:w-[55%] md:w-auto">
            <figure className="relative flex h-full flex-col border border-espresso/15 p-6 pt-12">
              <span aria-hidden className="absolute top-2 left-5 font-serif text-7xl leading-none text-gold">
                “
              </span>
              <div role="img" aria-label="Оцінка 5 з 5" className="text-sm tracking-widest text-gold">
                ★★★★★
              </div>
              <blockquote className="mt-3 text-sm leading-relaxed">{r.text}</blockquote>
              <figcaption className="mt-auto pt-5">
                <span className="font-serif text-xl">{r.name}</span>
                <span className="block text-xs text-muted">{r.service}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
