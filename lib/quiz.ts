// Deterministic quiz engine, no AI. Relative imports with extensions only, so `node --test` can run it.
import { masters, services, type CategoryId, type Master, type Occasion, type Service, type Style } from "../data/salon.ts";

/** Minutes: up to 1 hour, about 2 hours, half a day. */
export const timeLimits = [60, 120, 240] as const;
export type TimeLimit = (typeof timeLimits)[number];

export type QuizAnswers = { occasion: Occasion; areas: CategoryId[]; style: Style; timeLimit: TimeLimit };

export type Look = {
  lookName: string;
  services: Service[];
  totalDuration: number;
  totalPriceFrom: number;
  masters: Master[];
  /** Keys into `moodboard` in data/quiz.ts. */
  moodboard: string[];
  note?: string;
};

const maxServices = 4;
const maxPerArea = 2;

// Never suggest two services of one kind together (two manicures, two colourings, ...).
const exclusiveGroups = [
  ["express-manicure", "classic-manicure", "gel-manicure", "nail-extension"],
  ["pedicure", "gel-pedicure"],
  ["blow-dry", "evening-styling"],
  ["hair-colouring", "balayage"],
  ["lash-lamination", "lash-refill", "lash-extension"],
];
const colourIds = new Set(["hair-colouring", "balayage"]);

// Fixed lookup: 12 style + occasion pairs; any other pair falls back to a name per style.
const lookNames: Record<string, string> = {
  "minimal:daily": "Ранковий шовк",
  "minimal:self": "Тихий ритуал",
  "minimal:date": "М'яке світло",
  "minimal:photo": "Чисте полотно",
  "classic:daily": "Атласна класика",
  "classic:date": "Тепла класика",
  "classic:event": "Вишукана класика",
  "accent:date": "Смак вишні",
  "accent:event": "Святковий акцент",
  "accent:photo": "Кадр з акцентом",
  "glam:event": "Вечірній глем",
  "glam:photo": "Сяйво кадру",
};
const fallbackNames: Record<Style, string> = {
  minimal: "Спокійна гармонія",
  classic: "Своя класика",
  accent: "Живий акцент",
  glam: "Вишуканий блиск",
};

export const lookName = (style: Style, occasion: Occasion) => lookNames[`${style}:${occasion}`] ?? fallbackNames[style];

const score = (s: Service, a: QuizAnswers) =>
  s.tags.priority * 2 + (s.tags.styles.includes(a.style) ? 3 : 0) + (s.tags.occasions.includes(a.occasion) ? 3 : 0);

const matches = (s: Service, a: QuizAnswers) => s.tags.styles.includes(a.style) || s.tags.occasions.includes(a.occasion);

const byScore = (a: QuizAnswers) => (x: Service, y: Service) =>
  score(y, a) - score(x, a) || x.duration - y.duration || x.id.localeCompare(y.id);

const shortest = (list: Service[]) => list.reduce((best, s) => (s.duration < best.duration ? s : best));

const notes = {
  skipped: "За цей час усе одразу не вмістити, тому ми залишили найважливіше. Решту можна додати окремим візитом.",
  long: "Найкоротша процедура для цього напряму триває трохи довше, ніж ви обрали. Адміністратор підкаже, як зручніше розподілити час.",
};

/** `catalog` is injectable for tests; the site always uses the salon data. */
export function buildLook(answers: QuizAnswers, catalog: Service[] = services): Look {
  const areas = [...new Set(answers.areas)];
  const pool = catalog.filter((s) => s.tags.areas.some((a) => areas.includes(a)));
  const areaOf = (s: Service) => areas.find((a) => s.tags.areas.includes(a));
  const rank = byScore(answers);

  // Areas that have a service at all, cheapest first: cover as many as the limit allows.
  const mins = areas
    .map((area) => ({ area, min: pool.filter((s) => areaOf(s) === area).reduce((m, s) => Math.min(m, s.duration), Infinity) }))
    .filter((x) => x.min !== Infinity)
    .sort((x, y) => x.min - y.min);
  const covered: typeof mins = [];
  let reserved = 0;
  for (const x of mins) {
    if (reserved + x.min > answers.timeLimit) break;
    covered.push(x);
    reserved += x.min;
  }

  const picked: Service[] = [];
  let used = 0;
  // Best service per covered area, leaving room for the minimum of the areas still to come.
  let reserve = reserved;
  for (const { area, min } of covered) {
    reserve -= min;
    const best = pool
      .filter((s) => areaOf(s) === area && used + s.duration + reserve <= answers.timeLimit)
      .sort(rank)[0];
    picked.push(best);
    used += best.duration;
  }

  // Extras by score while they fit, relevant to the answers, and are not a duplicate kind.
  for (const s of [...pool].sort(rank)) {
    if (picked.length >= maxServices) break;
    if (picked.includes(s) || !matches(s, answers) || used + s.duration > answers.timeLimit) continue;
    if (picked.filter((p) => areaOf(p) === areaOf(s)).length >= maxPerArea) continue;
    if (exclusiveGroups.some((g) => g.includes(s.id) && picked.some((p) => g.includes(p.id)))) continue;
    picked.push(s);
    used += s.duration;
  }

  let note: string | undefined;
  if (picked.length === 0) {
    // Nothing fits the limit: show the shortest service instead of an empty result.
    picked.push(shortest(pool.length ? pool : catalog));
    note = notes.long;
  } else if (covered.length < areas.length) {
    note = notes.skipped;
  }

  picked.sort((x, y) => catalog.indexOf(x) - catalog.indexOf(y));

  const pickedAreas = areas.filter((a) => picked.some((s) => s.tags.areas.includes(a)));
  const wantsColour = picked.some((s) => colourIds.has(s.id));
  const suggested = pickedAreas
    .map((area) => {
      const options = masters.filter((m) => m.areas.includes(area));
      // Hair has a colourist and a hairdresser: match by what is booked.
      return options.find((m) => (area === "hair" ? m.role.toLowerCase().includes("колорист") === wantsColour : true)) ?? options[0];
    })
    .filter((m, i, all): m is Master => !!m && all.indexOf(m) === i)
    .slice(0, 2);

  return {
    lookName: lookName(answers.style, answers.occasion),
    services: picked,
    totalDuration: picked.reduce((sum, s) => sum + s.duration, 0),
    totalPriceFrom: picked.reduce((sum, s) => sum + s.priceFrom, 0),
    masters: suggested,
    moodboard: [1, 2, 3].map((n) => `${answers.style}-${n}`),
    note,
  };
}

/** Short summary for the booking comment, e.g. "Образ «Ранковий шовк»: нігті, волосся, до 2 годин". */
export const summary = (look: Look, areaLabels: string[], timeLabel: string) =>
  `Образ «${look.lookName}»: ${areaLabels.join(", ").toLowerCase()}, ${timeLabel.toLowerCase()}`;
