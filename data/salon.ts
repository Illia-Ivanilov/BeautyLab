// Single typed source of truth for salon data: the site, the booking route and (later) the quiz and the chat read from here.
// Keep this file free of imports so `node --test` can load it. UI copy (headings, nav, button labels) lives in data/site.ts.

export type CategoryId = "nails" | "hair" | "brows-lashes";

/** Quiz tags. Labels (Ukrainian) are in the comments to map them to the quiz answers. */
export type Style = "minimal" | "classic" | "accent" | "glam"; // природний мінімалізм, класика, яскравий акцент, вишуканий глем
export type Occasion = "daily" | "date" | "event" | "photo" | "self"; // щодня, побачення, свято або весілля, фотосесія, для себе

export type Service = {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  /** Minutes. Use `formatDuration` for display. */
  duration: number;
  /** Price in UAH, shown as "від X грн". */
  priceFrom: number;
  tags: {
    areas: CategoryId[];
    styles: Style[];
    occasions: Occasion[];
    /** 1 (nice to have) to 3 (the first thing to suggest). */
    priority: 1 | 2 | 3;
  };
  /** One-line benefit, used by the signature section when the service is featured. */
  benefit?: string;
  /** Overrides the category photo in the signature section. */
  featuredImage?: string;
  featuredImageAlt?: string;
};

export type Master = {
  id: string;
  name: string;
  role: string;
  years: number;
  /** Categories the master works in; the quiz matches masters by these. */
  areas: CategoryId[];
  quote: string;
  /** Portrait path, e.g. "/images/master-olena.jpg". Leave undefined to show the placeholder. */
  image?: string;
};

export const categories: { id: CategoryId; label: string; image: string; imageAlt: string }[] = [
  { id: "nails", label: "Нігті", image: "/images/hero-2.jpg", imageAlt: "Рука з мигдалеподібним манікюром у ніжно-рожевих і шоколадних тонах" },
  { id: "hair", label: "Волосся", image: "/images/hero-3.jpg", imageAlt: "Довге хвильясте волосся медового відтінку, вигляд ззаду" },
  { id: "brows-lashes", label: "Брови та вії", image: "/images/brows-lashes.jpg", imageAlt: "Нарощені вії та акуратно оформлена брова" },
];

export const services: Service[] = [
  // Нігті
  {
    id: "express-manicure",
    category: "nails",
    name: "Експрес-манікюр",
    description: "Швидкий догляд: форма, кутикула і поживна олія без покриття.",
    duration: 40,
    priceFrom: 350,
    tags: { areas: ["nails"], styles: ["minimal", "classic"], occasions: ["daily", "date"], priority: 1 },
  },
  {
    id: "classic-manicure",
    category: "nails",
    name: "Класичний манікюр",
    description: "Обрізний або апаратний манікюр, форма, догляд за кутикулою.",
    duration: 60,
    priceFrom: 450,
    tags: { areas: ["nails"], styles: ["minimal", "classic"], occasions: ["daily", "self"], priority: 2 },
  },
  {
    id: "gel-manicure",
    category: "nails",
    name: "Манікюр з гель-лаком",
    description: "Манікюр, вирівнювання нігтя, покриття гель-лаком у відтінку на ваш вибір.",
    duration: 90,
    priceFrom: 750,
    tags: { areas: ["nails"], styles: ["minimal", "classic", "accent"], occasions: ["daily", "date", "event", "self"], priority: 3 },
    benefit: "Ідеальна форма і стійке покриття, що тримається до трьох тижнів.",
  },
  {
    id: "pedicure",
    category: "nails",
    name: "Педикюр",
    description: "Догляд за стопами, обробка нігтів і шкіри, масаж.",
    duration: 90,
    priceFrom: 900,
    tags: { areas: ["nails"], styles: ["minimal", "classic"], occasions: ["daily", "event", "self"], priority: 2 },
  },
  {
    id: "gel-pedicure",
    category: "nails",
    name: "Педикюр з гель-лаком",
    description: "Повний педикюр і стійке покриття гель-лаком у вибраному відтінку.",
    duration: 120,
    priceFrom: 1100,
    tags: { areas: ["nails"], styles: ["classic", "accent", "glam"], occasions: ["date", "event", "self"], priority: 2 },
  },
  {
    id: "nail-extension",
    category: "nails",
    name: "Нарощення нігтів",
    description: "Моделювання форми гелем з покриттям і дизайном за бажанням.",
    duration: 150,
    priceFrom: 1300,
    tags: { areas: ["nails"], styles: ["accent", "glam"], occasions: ["date", "event", "photo"], priority: 3 },
  },
  // Волосся
  {
    id: "blow-dry",
    category: "hair",
    name: "Укладка феном",
    description: "Миття і гладка або об'ємна укладка на кожен день.",
    duration: 40,
    priceFrom: 500,
    tags: { areas: ["hair"], styles: ["classic", "glam"], occasions: ["daily", "date", "event"], priority: 1 },
  },
  {
    id: "evening-styling",
    category: "hair",
    name: "Вечірня укладка",
    description: "Укладка для події: локони, хвилі або зібране волосся.",
    duration: 60,
    priceFrom: 800,
    tags: { areas: ["hair"], styles: ["glam", "classic"], occasions: ["event", "photo", "date"], priority: 3 },
  },
  {
    id: "women-haircut",
    category: "hair",
    name: "Жіноча стрижка",
    description: "Консультація, миття, стрижка та укладання.",
    duration: 75,
    priceFrom: 900,
    tags: { areas: ["hair"], styles: ["minimal", "classic"], occasions: ["daily", "self"], priority: 3 },
  },
  {
    id: "hair-restoration",
    category: "hair",
    name: "Ритуал відновлення",
    description: "Глибоке живлення і відновлення структури волосся.",
    duration: 90,
    priceFrom: 1500,
    tags: { areas: ["hair"], styles: ["minimal", "classic"], occasions: ["daily", "self"], priority: 2 },
    benefit: "Повільний догляд, після якого волосся стає м'яким і слухняним.",
    featuredImage: "/images/hair.jpg",
    featuredImageAlt: "Довге хвильясте темне волосся з теплими карамельними пасмами, вигляд ззаду",
  },
  {
    id: "hair-colouring",
    category: "hair",
    name: "Фарбування",
    description: "Одноколірне фарбування, підбір відтінку, догляд після процедури.",
    duration: 180,
    priceFrom: 2200,
    tags: { areas: ["hair"], styles: ["minimal", "classic", "accent"], occasions: ["self", "daily"], priority: 3 },
    benefit: "Глибокий, природний колір і здорове сяйво волосся.",
  },
  {
    id: "balayage",
    category: "hair",
    name: "Складне фарбування (балаяж)",
    description: "Багатошарове освітлення з м'яким переходом і тонуванням.",
    duration: 240,
    priceFrom: 3500,
    tags: { areas: ["hair"], styles: ["minimal", "accent", "glam"], occasions: ["self", "event", "photo"], priority: 2 },
  },
  // Брови та вії
  {
    id: "brow-tint",
    category: "brows-lashes",
    name: "Фарбування брів",
    description: "Підбір відтінку і фарбування брів фарбою або хною.",
    duration: 30,
    priceFrom: 300,
    tags: { areas: ["brows-lashes"], styles: ["minimal", "classic"], occasions: ["daily", "self"], priority: 1 },
  },
  {
    id: "brow-correction",
    category: "brows-lashes",
    name: "Корекція брів",
    description: "Підбір форми та акуратна корекція з фарбуванням за потреби.",
    duration: 40,
    priceFrom: 450,
    tags: { areas: ["brows-lashes"], styles: ["minimal", "classic"], occasions: ["daily", "date"], priority: 2 },
  },
  {
    id: "brow-lamination",
    category: "brows-lashes",
    name: "Ламінування брів",
    description: "Фіксація форми і догляд, брови виглядають густішими.",
    duration: 60,
    priceFrom: 800,
    tags: { areas: ["brows-lashes"], styles: ["minimal", "accent"], occasions: ["daily", "self", "photo"], priority: 3 },
  },
  {
    id: "lash-lamination",
    category: "brows-lashes",
    name: "Ламінування вій",
    description: "Підкручування і догляд за власними віями.",
    duration: 60,
    priceFrom: 700,
    tags: { areas: ["brows-lashes"], styles: ["minimal", "classic"], occasions: ["daily", "self"], priority: 2 },
  },
  {
    id: "lash-refill",
    category: "brows-lashes",
    name: "Корекція нарощених вій",
    description: "Добір вій на місце тих, що випали, і освіження ефекту.",
    duration: 90,
    priceFrom: 800,
    tags: { areas: ["brows-lashes"], styles: ["classic", "glam"], occasions: ["daily", "date"], priority: 1 },
  },
  {
    id: "lash-extension",
    category: "brows-lashes",
    name: "Нарощення вій",
    description: "Класичний або об'ємний ефект, підібраний під розріз ока.",
    duration: 120,
    priceFrom: 1200,
    tags: { areas: ["brows-lashes"], styles: ["classic", "accent", "glam"], occasions: ["date", "event", "photo"], priority: 3 },
    benefit: "Виразний погляд без туші, природний ефект щодня.",
  },
];

/** Order of the three cards in the dark signature section. */
export const featuredIds = ["gel-manicure", "hair-restoration", "lash-extension"] as const;

export const masters: Master[] = [
  { id: "olena", name: "Олена Ковальчук", role: "Стиліст-колорист", years: 9, areas: ["hair"], quote: "Колір має підкреслювати вас, а не змінювати." },
  { id: "maria", name: "Марія Лисенко", role: "Майстер манікюру", years: 6, areas: ["nails"], quote: "Добрий манікюр починається з уваги до деталей." },
  { id: "anna", name: "Анна Шевченко", role: "Брови та вії", years: 5, areas: ["brows-lashes"], quote: "Найкращий результат виглядає природно." },
  { id: "daryna", name: "Дарина Мельник", role: "Перукар", years: 7, areas: ["hair"], quote: "Стрижка має жити разом із вами щодня." },
];

export const faq = [
  { q: "Як записатися і чи можна скасувати візит?", a: "Залишіть заявку на сайті або напишіть адміністратору в Telegram. Скасувати чи перенести запис можна безкоштовно не пізніше ніж за 24 години до візиту." },
  { q: "Як відбувається оплата?", a: "Оплата після процедури в салоні: готівкою або карткою. Передоплата не потрібна." },
  { q: "Чи є парковка?", a: "Так, поруч із салоном є безкоштовна міська парковка. Адміністратор підкаже, де зручніше залишити авто." },
  { q: "Чи є гарантія на покриття?", a: "Якщо покриття відшарувалося протягом 7 днів, майстер безкоштовно виправить його. Для цього напишіть нам у Telegram." },
  { q: "Як ви дбаєте про стерильність?", a: "Інструменти проходять очищення, дезінфекцію та стерилізацію, а одноразові матеріали відкриваємо при вас." },
  { q: "Чи можна придбати подарунковий сертифікат?", a: "Так, сертифікат можна оформити на суму або на конкретну послугу. Напишіть адміністратору, і ми все підготуємо." },
  { q: "Чи приймаєте дітей?", a: "Так, для дітей від 7 років доступні манікюр і стрижка. До 14 років потрібна присутність когось із дорослих." },
];

/** Fictional business data: contacts and hours for the footer, booking section and JSON-LD. */
export const settings = {
  name: "Beauty Lab",
  street: "вул. Сумська, 25",
  city: "Харків",
  country: "UA",
  address: "м. Харків, вул. Сумська, 25",
  phone: "+380 57 123 45 67",
  telephone: "+380571234567",
  priceRange: "₴₴",
  hours: [
    { label: "Пн–Сб", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "20:00" },
    { label: "Нд", days: ["Sunday"], opens: "11:00", closes: "18:00" },
  ],
};

export const formatPrice = (price: number) => `від ${price.toString().replace(/\B(?=(\d{3})+$)/g, " ")} грн`;

/** 90 -> "1 год 30 хв", 40 -> "40 хв", 180 -> "3 год". */
export const formatDuration = (minutes: number) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h} год`, m && `${m} хв`].filter(Boolean).join(" ");
};

const yearsForms = ["рік", "роки", "років"];
export const yearsLabel = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  const form = m10 === 1 && m100 !== 11 ? 0 : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2;
  return `${n} ${yearsForms[form]} досвіду`;
};
