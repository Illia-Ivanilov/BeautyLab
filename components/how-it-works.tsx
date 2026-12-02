import { howSection, telegramBotUrl } from "@/data/site";

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-20 bg-sand py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <p className="text-xs tracking-[0.2em] text-muted uppercase">— {howSection.label}</p>
        <h2 id="how-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
          {howSection.title}
        </h2>
        <div className="relative mt-12">
          {/* Thin connecting line: vertical on mobile, horizontal through the circles on desktop. */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[21px] w-px bg-espresso/25 md:inset-x-0 md:top-[21px] md:bottom-auto md:left-0 md:h-px md:w-auto" />
        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {howSection.steps.map((s) => (
            <li key={s.n} className="relative flex gap-5 md:block">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-espresso/40 bg-sand font-serif text-xl">
                {s.n}
              </span>
              <div className="md:mt-6">
                <h3 className="font-serif text-2xl md:text-3xl">{s.title}</h3>
                <p className="mt-2 text-sm text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
        <div className="mt-12 border-t border-espresso/20 pt-8">
          <a
            href={telegramBotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center border border-espresso px-6 text-sm"
          >
            {howSection.telegramNote}
          </a>
        </div>
      </div>
    </section>
  );
}
