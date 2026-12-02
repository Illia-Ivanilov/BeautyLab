import { marqueeServices } from "@/data/site";

export default function Marquee() {
  // Two copies, shifted by 50%, give a seamless loop. Without motion the strip scrolls by hand.
  return (
    <div className="overflow-hidden border-y border-espresso/15 py-5 motion-reduce:overflow-x-auto">
      <ul className="flex w-max animate-[marquee_40s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[0, 1].map((copy) =>
          marqueeServices.map((name) => (
            <li
              key={`${copy}-${name}`}
              aria-hidden={copy === 1}
              className="flex items-center font-serif text-2xl whitespace-nowrap md:text-3xl"
            >
              <span className="px-6 md:px-10">{name}</span>
              <span aria-hidden className="text-gold">
                ✦
              </span>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
