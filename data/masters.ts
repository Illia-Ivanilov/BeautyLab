export type Master = {
  id: string;
  name: string;
  role: string;
  years: number;
  quote: string;
  /** Portrait path, e.g. "/images/master-olena.jpg". Leave undefined to show the placeholder. */
  image?: string;
};

export const masters: Master[] = [
  { id: "olena", name: "Олена Ковальчук", role: "Стиліст-колорист", years: 9, quote: "Колір має підкреслювати вас, а не змінювати.", image: undefined },
  { id: "maria", name: "Марія Лисенко", role: "Майстер манікюру", years: 6, quote: "Добрий манікюр починається з уваги до деталей.", image: undefined },
  { id: "anna", name: "Анна Шевченко", role: "Брови та вії", years: 5, quote: "Найкращий результат виглядає природно.", image: undefined },
  { id: "daryna", name: "Дарина Мельник", role: "Перукар", years: 7, quote: "Стрижка має жити разом із вами щодня.", image: undefined },
];

/** Booking link: soft navigation to /?master=<id>#booking; the form (item 5) reads the `master` search param. */
export const masterBookingHref = (id: string) => `/?master=${id}#booking`;

const yearsForms = ["рік", "роки", "років"];
export const yearsLabel = (n: number) => {
  const m10 = n % 10;
  const m100 = n % 100;
  const form = m10 === 1 && m100 !== 11 ? 0 : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2;
  return `${n} ${yearsForms[form]} досвіду`;
};
