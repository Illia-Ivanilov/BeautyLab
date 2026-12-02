import Image from "next/image";
import { about } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="mx-auto grid max-w-7xl scroll-mt-20 gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-20">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-t-full bg-sand lg:mx-0">
        <Image
          src={about.image}
          alt={about.imageAlt}
          fill
          sizes="(min-width: 1024px) 448px, 90vw"
          className="photo-grade object-cover"
        />
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-xs tracking-[0.2em] text-muted uppercase">— {about.label}</p>
        <h2 className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">{about.title}</h2>
        <p className="mt-6 max-w-xl text-muted">{about.text}</p>
        <ol className="mt-10 border-t border-espresso/15">
          {about.principles.map((p) => (
            <li key={p.n} className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-espresso/15 py-5">
              <span className="font-serif text-2xl text-muted">{p.n}</span>
              <div>
                <h3 className="font-serif text-2xl">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
