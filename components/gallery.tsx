"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import GalleryPhoto from "@/components/gallery-photo";
import { beforeAfter, galleryItems } from "@/data/gallery";
import { categories, type CategoryId } from "@/data/services";
import { gallerySection } from "@/data/site";

// Both load on demand: the slider as the section mounts, the lightbox on first open.
const Lightbox = dynamic(() => import("@/components/lightbox"), { ssr: false });
const BeforeAfter = dynamic(() => import("@/components/before-after"), {
  ssr: false,
  loading: () => <div className="mx-auto aspect-[4/5] w-full max-w-md bg-sand" />,
});

const filters: { id: CategoryId | "all"; label: string }[] = [{ id: "all", label: gallerySection.all }, ...categories];

export default function Gallery() {
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const items = filter === "all" ? galleryItems : galleryItems.filter((i) => i.category === filter);

  return (
    <section id="works" aria-labelledby="works-title" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <p className="text-xs tracking-[0.2em] text-muted uppercase">— {gallerySection.label}</p>
      <h2 id="works-title" className="mt-6 font-serif text-4xl leading-[1.05] md:text-5xl">
        {gallerySection.title}
      </h2>
      <div role="group" aria-label="Категорія робіт" className="mt-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`min-h-11 border px-5 text-sm transition-colors motion-reduce:transition-none ${
              filter === f.id ? "border-espresso bg-espresso text-ivory" : "border-espresso/30"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <ul className="mt-8 columns-2 gap-3 md:columns-3 md:gap-4">
        {items.map((item, i) => (
          <li key={item.id} className="mb-3 break-inside-avoid md:mb-4">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Відкрити фото: ${item.alt}`}
              className="group relative block w-full overflow-hidden"
              style={{ aspectRatio: item.ratio.replace("/", " / ") }}
            >
              <GalleryPhoto
                item={item}
                sizes="(min-width: 768px) 33vw, 50vw"
                className="transition-transform duration-700 motion-reduce:transition-none [@media(hover:hover)]:group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}

      <div className="mt-16 md:mt-24">
        <h3 className="font-serif text-3xl md:text-4xl">{beforeAfter.title}</h3>
        <p className="mt-2 mb-6 text-sm text-muted">{beforeAfter.hint}</p>
        <BeforeAfter />
      </div>
    </section>
  );
}
