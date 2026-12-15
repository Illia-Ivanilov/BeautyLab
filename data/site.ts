export const nav = [
  { label: "Про нас", href: "#about" },
  { label: "Послуги", href: "#services" },
  { label: "Майстри", href: "#masters" },
  { label: "Галерея", href: "#works" },
  { label: "Відгуки", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Спитати адміністратора", href: "#ask" },
  { label: "Контакти", href: "#booking" },
] as const;

export const bookingHref = "#booking";

export const telegramBotUrl = process.env.NEXT_PUBLIC_TELEGRAM_BOT_URL || "#";

export const footer = {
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
  secondary: { label: "Підібрати образ за 30 секунд", href: "#quiz" },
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

export const about = {
  label: "Про нас",
  title: "Простір, де турбота про себе не потребує поспіху",
  text: "Beauty Lab створений для тих, хто цінує тишу, увагу і чесний результат. Ми працюємо повільно, пояснюємо кожен крок і підбираємо догляд так, щоб він підходив саме вам.",
  image: "/images/about.jpg",
  imageAlt: "Світлий кабінет манікюру з великим вікном, зручним кріслом і аркою в стіні",
  principles: [
    { n: "01", title: "Індивідуальний підхід", text: "Перед кожною процедурою розмовляємо про ваші побажання і стиль життя." },
    { n: "02", title: "Бездоганна стерильність", text: "Інструменти проходять багатоступеневу обробку, одноразові матеріали відкриваємо при вас." },
    { n: "03", title: "Матеріали преміум-класу", text: "Працюємо з перевіреними професійними брендами, які дбають про шкіру і волосся." },
  ],
} as const;

export const servicesSection = { label: "Послуги", title: "Послуги та ціни", note: "Остаточну вартість майстер уточнить на консультації." } as const;

export const signature = { label: "Авторські процедури", title: "Те, за чим повертаються" } as const;

export const mastersSection = { label: "Майстри", title: "Ваші майстри" } as const;

export const gallerySection = { label: "Роботи", title: "Наші роботи", all: "Усі" } as const;

export const howSection = {
  label: "Як це працює",
  title: "Від заявки до візиту",
  steps: [
    { n: "1", title: "Залишаєте заявку", text: "Оберіть послугу та зручний час у формі, це займе хвилину." },
    { n: "2", title: "Адміністратор підтверджує час", text: "Ми зателефонуємо або напишемо, щоб узгодити деталі." },
    { n: "3", title: "Приходите і відпочиваєте", text: "Решту беремо на себе: кава, спокій і уважний майстер." },
  ],
  telegramNote: "Або напишіть адміністратору в Telegram",
} as const;

export const reviewsSection = { label: "Відгуки", title: "Що кажуть гості" } as const;

export const faqSection = { label: "Питання", title: "Поширені запитання" } as const;

export const bookingSection = {
  label: "Запис",
  title: "Запишіться на зручний час",
  text: "Залишіть заявку, і адміністратор зв'яжеться з вами, щоб підтвердити день і годину. Це безкоштовно і ні до чого не зобов'язує.",
  mapLabel: "Сумська, 25",
  anyMaster: "Будь-який",
  timeWindows: [
    { value: "morning", label: "Ранок" },
    { value: "day", label: "День" },
    { value: "evening", label: "Вечір" },
  ],
  consent: "Погоджуюсь на обробку даних",
  submit: "Надіслати заявку",
  success: "Дякуємо! Адміністратор зв'яжеться з вами найближчим часом",
  error: "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть адміністратору в Telegram.",
  errorLink: "Написати в Telegram",
  summary: "Перевірте, будь ласка, поля, позначені нижче",
} as const;

export const mobileBar = { book: "Записатися", ask: "Спитати адміністратора" } as const;

export const askSection = {
  label: "Асистент",
  title: "Спитайте адміністратора",
  text: "Ціни, майстри, години роботи: відповімо одразу, а запис підтвердить адміністратор.",
  note: "Відповідає ШІ-асистент Beauty Lab. Не вводьте особисті дані в чат, для запису скористайтеся формою.",
} as const;

export const chat = {
  header: "Адміністратор Beauty Lab · ШІ",
  welcome: "Доброго дня. Допоможу з цінами, майстрами та часом роботи. Оберіть питання нижче або напишіть своє.",
  chips: [
    { id: "prices", label: "Скільки коштує манікюр?" },
    { id: "brows", label: "Хто робить брови?" },
    { id: "address", label: "Де ви знаходитесь?" },
    { id: "quiz", label: "Підібрати образ" },
    { id: "book", label: "Хочу записатися" },
  ],
  inputLabel: "Ваше запитання",
  placeholder: "Напишіть запитання",
  send: "Надіслати",
  typing: "Адміністратор друкує",
  fillForm: "Заповнити заявку",
  telegram: "Написати в Telegram",
  error: "Зараз не вдається відповісти. Кнопки вище працюють, а ще можна залишити заявку у формі або написати адміністратору в Telegram.",
  rateLimited: "Повідомлень сьогодні було багато, тож я трохи перепочину. Кнопки вище працюють, а ще можна залишити заявку у формі або написати адміністратору в Telegram.",
} as const;

// NEXT_PUBLIC_SITE_URL wins; on Vercel falls back to the project's production domain (set by Vercel), else localhost.
// Server-only fallback: siteUrl is used in metadata, robots and sitemap, never in client code.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000").replace(/\/$/, "");

export const seo = {
  title: "Beauty Lab – салон краси в Харкові",
  description: "Beauty Lab у Харкові: манікюр, педикюр, стрижки, фарбування, брови та вії. Спокійна атмосфера, уважні майстри, онлайн-запис.",
  tagline: "Салон краси · Харків",
} as const;
