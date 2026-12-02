"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { hero } from "@/data/site";

// Arch = rounded top. Photos are credited in CREDITS.md.
const arches = [
  { className: "left-0 top-[10%] w-[60%] aspect-[3/4]", src: "/images/hero-1.jpg", alt: "Світлий інтер'єр салону з арками, мармуровою стійкою та рожевими кріслами", sizes: "(min-width: 1024px) 340px, 240px", preload: true, shift: 40, delay: 0.5 },
  { className: "right-0 top-0 w-[34%] aspect-[3/4]", src: "/images/hero-2.jpg", alt: "Рука з мигдалеподібним манікюром у ніжно-рожевих і шоколадних тонах", sizes: "(min-width: 1024px) 200px, 140px", preload: false, shift: -40, delay: 0.65 },
  { className: "right-[4%] bottom-0 w-[36%] aspect-[3/4]", src: "/images/hero-3.jpg", alt: "Довге хвильясте волосся медового відтінку, вигляд ззаду", sizes: "(min-width: 1024px) 210px, 150px", preload: false, shift: 24, delay: 0.8 },
];

function Arch({
  a,
  progress,
  reduce,
}: {
  a: (typeof arches)[number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduce: boolean;
}) {
  // Parallax is capped at 40px by the shift values; none under reduced motion.
  const y = useTransform(progress, [0, 1], [0, reduce ? 0 : -a.shift]);
  return (
    <motion.div className={`absolute ${a.className}`} style={{ y }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: a.delay, ease: [0.22, 1, 0.36, 1] }}
        className="relative size-full overflow-hidden rounded-t-full bg-sand"
      >
        <Image
          src={a.src}
          alt={a.alt}
          fill
          sizes={a.sizes}
          preload={a.preload}
          className="photo-grade object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

function MagneticLink({ href, children, enabled }: { href: string; children: React.ReactNode; enabled: boolean }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

  return (
    <motion.a
      href={href}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (!enabled) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className="inline-flex min-h-12 items-center justify-center bg-espresso px-8 text-sm text-ivory"
    >
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const [magnetic, setMagnetic] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Magnetic effect only on desktop with a precise pointer.
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
    const update = () => setMagnetic(mq.matches && !reduce);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [reduce]);

  return (
    <section
      ref={ref}
      className="mx-auto grid min-h-svh max-w-7xl items-center gap-10 px-5 pt-28 pb-12 md:px-10 lg:grid-cols-2 lg:gap-16 lg:pt-24"
    >
      <div>
        <p className="text-xs tracking-[0.2em] text-muted uppercase">— {hero.label}</p>
        <h1 className="mt-6 font-serif text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
          {hero.titleLines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-2">
              <motion.span
                className={`block ${"accent" in line ? "italic" : ""}`}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line.text}
              </motion.span>
            </span>
          ))}
        </h1>
        <p className="mt-6 max-w-md text-muted">{hero.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <MagneticLink href={hero.primary.href} enabled={magnetic}>
            {hero.primary.label}
          </MagneticLink>
          <a
            href={hero.secondary.href}
            className="inline-flex min-h-12 items-center justify-center border border-espresso px-8 text-sm"
          >
            {hero.secondary.label}
          </a>
        </div>
      </div>
      <div className="relative mx-auto aspect-[5/6] w-full max-w-md lg:max-w-none">
        {arches.map((a) => (
          <Arch key={a.src} a={a} progress={scrollYProgress} reduce={reduce} />
        ))}
      </div>
    </section>
  );
}
