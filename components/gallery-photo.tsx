import Image from "next/image";
import type { GalleryItem } from "@/data/gallery";

/** Fills its relatively positioned parent: the photo, or a neutral tile while `src` is missing. */
export default function GalleryPhoto({ item, sizes, className = "" }: { item: GalleryItem; sizes: string; className?: string }) {
  if (item.src) {
    return (
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={sizes}
        style={{ objectPosition: item.position }}
        className={`photo-grade object-cover ${className}`}
      />
    );
  }
  return <div role="img" aria-label={item.alt} className={`size-full bg-gradient-to-b from-blush to-sand ${className}`} />;
}
