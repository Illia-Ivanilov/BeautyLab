// Quiz copy and image mapping. Swapping a photo is a one-line change in `styleImages` or `moodboard`.
// No `@/` imports so `node --test` can load it.
import type { CategoryId, Occasion, Style } from "./salon.ts";
import type { TimeLimit } from "../lib/quiz.ts";

export type QuizImage = {
  /** Omit for a neutral arch placeholder. */
  src?: string;
  alt: string;
  /** CSS object-position, gives reused photos a different crop. */
  position?: string;
};

// PLACEHOLDER: reused salon photos until one real photo per style arrives (see PLAN, content checklist).
export const styleImages: Record<Style, QuizImage> = {
  minimal: { src: "/images/about.jpg", alt: "Світлий кабінет з великим вікном і аркою в стіні" },
  classic: { src: "/images/hero-1.jpg", alt: "Світлий інтер'єр салону з арками та рожевими кріслами" },
  accent: { src: "/images/hero-2.jpg", alt: "Рука з манікюром у ніжно-рожевих і шоколадних тонах" },
  glam: { src: "/images/hero-3.jpg", alt: "Довге хвильясте волосся медового відтінку" },
};

const soft = (alt: string): QuizImage => ({ alt });

// Keys are `${style}-${n}`, n = 1..3 (see `buildLook`). Entries without `src` are placeholders.
export const moodboard: Record<string, QuizImage> = {
  "minimal-1": { src: "/images/about.jpg", alt: "Світла кімната зі спокійними лініями", position: "50% 20%" },
  "minimal-2": { src: "/images/brows-lashes.jpg", alt: "Природні брови та вії", position: "50% 70%" },
  "minimal-3": soft("Місце для фото: теплі нейтральні тони"),
  "classic-1": { src: "/images/hero-1.jpg", alt: "Інтер'єр салону з мармуровою стійкою", position: "50% 60%" },
  "classic-2": { src: "/images/hair.jpg", alt: "Гладке темне волосся з карамельними пасмами" },
  "classic-3": soft("Місце для фото: класичний манікюр"),
  "accent-1": { src: "/images/hero-2.jpg", alt: "Манікюр з виразним відтінком", position: "50% 30%" },
  "accent-2": { src: "/images/brows-lashes.jpg", alt: "Виразний погляд з нарощеними віями", position: "50% 40%" },
  "accent-3": soft("Місце для фото: яскравий акцент"),
  "glam-1": { src: "/images/hero-3.jpg", alt: "Локони медового відтінку", position: "50% 60%" },
  "glam-2": { src: "/images/hero-2.jpg", alt: "Довгий манікюр з блиском", position: "50% 80%" },
  "glam-3": soft("Місце для фото: вечірня укладка"),
};

export type QuizOption<T> = { value: T; label: string; image?: QuizImage; glyph?: string };

export const quiz = {
  label: "Підбери свій образ",
  title: "Підберемо образ за 30 секунд",
  step: (n: number) => `Крок ${n} з 4`,
  back: "Назад",
  next: "Далі",
  areasHint: "Оберіть щонайменше один напрям",
  occasion: {
    question: "Для якого приводу?",
    options: [
      { value: "daily", label: "Щодня", glyph: "01" },
      { value: "date", label: "Побачення", glyph: "02" },
      { value: "event", label: "Свято або весілля", glyph: "03" },
      { value: "photo", label: "Фотосесія", glyph: "04" },
      { value: "self", label: "Просто для себе", glyph: "05" },
    ] satisfies QuizOption<Occasion>[],
  },
  areas: {
    question: "Що хочемо оновити?",
    options: [
      { value: "nails", label: "Нігті", image: { src: "/images/hero-2.jpg", alt: "" } },
      { value: "hair", label: "Волосся", image: { src: "/images/hero-3.jpg", alt: "" } },
      { value: "brows-lashes", label: "Брови та вії", image: { src: "/images/brows-lashes.jpg", alt: "" } },
    ] satisfies QuizOption<CategoryId>[],
  },
  style: {
    question: "Який стиль вам ближчий?",
    options: [
      { value: "minimal", label: "Природний мінімалізм", image: styleImages.minimal },
      { value: "classic", label: "Класика", image: styleImages.classic },
      { value: "accent", label: "Яскравий акцент", image: styleImages.accent },
      { value: "glam", label: "Вишуканий глем", image: styleImages.glam },
    ] satisfies QuizOption<Style>[],
  },
  time: {
    question: "Скільки часу маєте?",
    options: [
      { value: 60, label: "До 1 години", glyph: "1" },
      { value: 120, label: "Близько 2 годин", glyph: "2" },
      { value: 240, label: "Півдня", glyph: "½" },
    ] satisfies QuizOption<TimeLimit>[],
  },
  result: {
    label: "Ваш образ",
    set: "Набір",
    total: "Разом",
    duration: "Тривалість",
    price: "Орієнтовна вартість",
    masters: "Рекомендуємо",
    moodboard: "Настрій образу",
    book: "Записатися на цей набір",
    ask: "Запитати адміністратора про набір",
    again: "Пройти ще раз",
  },
};

/** Question the admin chat will be prefilled with (item 7 listens for the `quiz-ask` event). */
export const askQuestion = (lookName: string, serviceNames: string[]) =>
  `Підкажіть, будь ласка, щодо набору «${lookName}»: ${serviceNames.join(", ")}`;
