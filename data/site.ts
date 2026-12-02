export const nav = [
  { label: "Про нас", href: "#about" },
  { label: "Послуги", href: "#services" },
  { label: "Майстри", href: "#masters" },
  { label: "Галерея", href: "#gallery" },
  { label: "Контакти", href: "#booking" },
] as const;

export const bookingHref = "#booking";

export const telegramBotUrl = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL || "#";

export const footer = {
  address: "м. Харків, вул. Сумська, 25",
  hours: "Щодня, 10:00–20:00",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Telegram-бот", href: telegramBotUrl },
  ],
  copyright: "© 2026 Beauty Lab · Демо-проєкт",
  // Stock photo sources until CREDITS.md is published (item 6).
  credits: { label: "Авторство фото", href: "https://unsplash.com" },
} as const;

export const hero = {
  label: "Салон краси · Харків",
  // The accent word is rendered in italic serif.
  titleLines: [{ text: "Краса, що" }, { text: "дихає", accent: true }, { text: "спокоєм" }],
  text: "Простір для догляду за нігтями, волоссям, бровами та віями. Без поспіху, з увагою до кожної деталі.",
  primary: { label: "Записатися онлайн", href: bookingHref },
  secondary: { label: "Переглянути послуги", href: "#services" },
} as const;

export const stats = [
  { value: 7, suffix: "", label: "років досвіду" },
  { value: 4200, suffix: "+", label: "задоволених клієнтів" },
  { value: 4, suffix: "", label: "майстри" },
  { value: 4.9, suffix: "", label: "середня оцінка" },
] as const;

export const marqueeServices = [
  "Манікюр",
  "Педикюр",
  "Стрижки",
  "Фарбування",
  "Догляд за волоссям",
  "Корекція брів",
  "Ламінування брів",
  "Нарощування вій",
] as const;
