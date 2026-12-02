export type CategoryId = "nails" | "hair" | "brows-lashes";

export type Service = {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  duration: string;
  /** Price in UAH, shown as "від X грн". */
  price: number;
  /** One-line benefit, used by the signature section when the service is featured. */
  benefit?: string;
  /** Overrides the category photo in the signature section. */
  featuredImage?: string;
  featuredImageAlt?: string;
};

export const categories: { id: CategoryId; label: string; image: string; imageAlt: string }[] = [
  { id: "nails", label: "Нігті", image: "/images/hero-2.jpg", imageAlt: "Рука з мигдалеподібним манікюром у ніжно-рожевих і шоколадних тонах" },
  { id: "hair", label: "Волосся", image: "/images/hero-3.jpg", imageAlt: "Довге хвильясте волосся медового відтінку, вигляд ззаду" },
  { id: "brows-lashes", label: "Брови та вії", image: "/images/brows-lashes.jpg", imageAlt: "Нарощені вії та акуратно оформлена брова" },
];

export const services: Service[] = [
  { id: "classic-manicure", category: "nails", name: "Класичний манікюр", description: "Обрізний або апаратний манікюр, форма, догляд за кутикулою.", duration: "60 хв", price: 450 },
  {
    id: "gel-manicure",
    category: "nails",
    name: "Манікюр з гель-лаком",
    description: "Манікюр, вирівнювання нігтя, покриття гель-лаком у відтінку на ваш вибір.",
    duration: "1 год 30 хв",
    price: 750,
    benefit: "Ідеальна форма і стійке покриття, що тримається до трьох тижнів.",
  },
  { id: "pedicure", category: "nails", name: "Педикюр", description: "Догляд за стопами, обробка нігтів і шкіри, масаж.", duration: "1 год 30 хв", price: 900 },
  { id: "nail-extension", category: "nails", name: "Нарощення нігтів", description: "Моделювання форми гелем з покриттям і дизайном за бажанням.", duration: "2 год 30 хв", price: 1300 },
  { id: "women-haircut", category: "hair", name: "Жіноча стрижка", description: "Консультація, миття, стрижка та укладання.", duration: "1 год 15 хв", price: 900 },
  {
    id: "hair-colouring",
    category: "hair",
    name: "Фарбування",
    description: "Одноколірне фарбування, підбір відтінку, догляд після процедури.",
    duration: "3 год",
    price: 2200,
    benefit: "Глибокий, природний колір і здорове сяйво волосся.",
  },
  {
    id: "hair-restoration",
    category: "hair",
    name: "Ритуал відновлення",
    description: "Глибоке живлення і відновлення структури волосся.",
    duration: "1 год 30 хв",
    price: 1500,
    benefit: "Повільний догляд, після якого волосся стає м'яким і слухняним.",
    featuredImage: "/images/hair.jpg",
    featuredImageAlt: "Довге хвильясте темне волосся з теплими карамельними пасмами, вигляд ззаду",
  },
  { id: "evening-styling", category: "hair", name: "Вечірня укладка", description: "Укладка для події: локони, хвилі або зібране волосся.", duration: "1 год", price: 800 },
  { id: "brow-correction", category: "brows-lashes", name: "Корекція брів", description: "Підбір форми та акуратна корекція з фарбуванням за потреби.", duration: "40 хв", price: 450 },
  { id: "brow-lamination", category: "brows-lashes", name: "Ламінування брів", description: "Фіксація форми і догляд, брови виглядають густішими.", duration: "1 год", price: 800 },
  {
    id: "lash-extension",
    category: "brows-lashes",
    name: "Нарощення вій",
    description: "Класичний або об'ємний ефект, підібраний під розріз ока.",
    duration: "2 год",
    price: 1200,
    benefit: "Виразний погляд без туші, природний ефект щодня.",
  },
  { id: "lash-lamination", category: "brows-lashes", name: "Ламінування вій", description: "Підкручування і догляд за власними віями.", duration: "1 год", price: 700 },
];

/** Order of the three cards in the dark signature section. */
export const featuredIds = ["gel-manicure", "hair-restoration", "lash-extension"] as const;

export const formatPrice = (price: number) => `від ${price.toString().replace(/\B(?=(\d{3})+$)/g, " ")} грн`;

/** Booking link: soft navigation to /?service=<id>#booking; the form (item 5) reads the `service` search param. */
export const serviceBookingHref = (id: string) => `/?service=${id}#booking`;
