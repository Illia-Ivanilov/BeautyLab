import type { CategoryId } from "@/data/salon";

export type GalleryItem = {
    id: string;
    category: CategoryId;
    /** Omit `src` for a neutral placeholder tile; set it (e.g. "/images/work-07.jpg") to swap in a real photo. */
    src?: string;
    alt: string;
    /** Tile shape in the masonry; also the lightbox frame. */
    ratio: "3/4" | "4/5" | "1/1" | "2/3";
    /** CSS object-position, gives reused photos a different crop. */
    position?: string;
};

const nailsAlt = "Мигдалеподібний манікюр у ніжно-рожевих і шоколадних тонах";
const lashesAlt = "Нарощені вії, вигляд у дзеркальці майстра";

// Items without `src` are placeholders. Reused photos repeat with other crops until real work photos arrive.
export const galleryItems: GalleryItem[] = [
    {
        id: "n1",
        category: "nails",
        src: "/images/hero-2.jpg",
        alt: nailsAlt,
        ratio: "3/4",
    },
    {
        id: "h1",
        category: "hair",
        src: "/images/hero-3.jpg",
        alt: "Довге хвильясте волосся медового відтінку, вигляд ззаду",
        ratio: "2/3",
    },
    {
        id: "b1",
        category: "brows-lashes",
        src: "/images/brows-lashes.jpg",
        alt: lashesAlt,
        ratio: "1/1",
        position: "50% 70%",
    },
    {
        id: "h2",
        category: "hair",
        src: "/images/hair.jpg",
        alt: "Довге темне волосся з карамельними пасмами, вигляд ззаду",
        ratio: "4/5",
    },
    {
        id: "n2",
        category: "nails",
        src: "/images/hero-2.jpg",
        alt: "Манікюр у ніжних відтінках, вигляд зверху",
        ratio: "4/5",
        position: "50% 80%",
    },
    {
        id: "b2",
        category: "brows-lashes",
        src: "/images/brows-lashes.jpg",
        alt: "Акуратно оформлена брова крупним планом",
        ratio: "3/4",
        position: "50% 100%",
    },
    {
        id: "n3",
        category: "nails",
        src: "/images/hero-2.jpg",
        alt: "Рука з манікюром, крупний план",
        ratio: "1/1",
        position: "50% 30%",
    },
    {
        id: "h3",
        category: "hair",
        src: "/images/hero-3.jpg",
        alt: "Локони медового відтінку, крупний план",
        ratio: "1/1",
        position: "50% 60%",
    },
    {
        id: "b3",
        category: "brows-lashes",
        src: "/images/brows-lashes.jpg",
        alt: "Природний догляд за бровами та віями",
        ratio: "4/5",
        position: "50% 40%",
    },
    {
        id: "h4",
        category: "hair",
        src: "/images/hair.jpg",
        alt: "Темне волосся з теплими відблисками, крупний план",
        ratio: "3/4",
        position: "50% 20%",
    },
    {
        id: "n4",
        category: "nails",
        src: "/images/hero-2.jpg",
        alt: "Манікюр мигдалеподібної форми, крупний план",
        ratio: "2/3",
        position: "50% 0%",
    },
    {
        id: "b4",
        category: "brows-lashes",
        src: "/images/brows-lashes.jpg",
        alt: "Вії та брова, крупний план",
        ratio: "4/5",
        position: "50% 20%",
    },
];

/** Before/after pair. PLACEHOLDER: two existing hair photos stand in until real before/after shots arrive. */
export const beforeAfter = {
    title: "До і після",
    before: {
        src: "/images/hair_before.jpg",
        alt: "Волосся до: погане волосся",
    },
    after: {
        src: "/images/hero-3.jpg",
        alt: "Волосся після: світлий медовий відтінок",
    },
    hint: "Перетягніть повзунок, щоб порівняти",
} as const;
