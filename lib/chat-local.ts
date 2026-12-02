// Answers for the quick-reply chips, built from data/salon.ts (no API call, no hard-coded numbers).
// Relative imports with extensions only, so node can run the tests directly.
import { formatDuration, formatPrice, masters, services, settings } from "../data/salon.ts";

export type ChipId = "prices" | "brows" | "address" | "quiz" | "book";
export type LocalAnswer = { text: string; action?: "quiz" | "booking" };

export const quizReply = "Охоче. Це чотири короткі запитання, після яких ви побачите набір послуг, час і вартість.";
export const bookReply = "Добре. Залишіть заявку, а адміністратор зв'яжеться з вами і підтвердить точний день і годину.";

export function localAnswer(chip: ChipId): LocalAnswer {
  switch (chip) {
    case "prices": {
      const list = services
        .filter((s) => s.category === "nails" && s.name.toLowerCase().includes("манікюр"))
        .map((s) => `${s.name}: ${formatPrice(s.priceFrom)}, ${formatDuration(s.duration)}`)
        .join("\n");
      return { text: `Манікюр у Beauty Lab:\n${list}\nОстаточну вартість майстер уточнить на консультації.` };
    }
    case "brows": {
      const who = masters.filter((m) => m.areas.includes("brows-lashes")).map((m) => `${m.name} (${m.role.toLowerCase()})`);
      return { text: `Брови та вії виконує: ${who.join(", ")}.` };
    }
    case "address": {
      const hours = settings.hours.map((h) => `${h.label} ${h.opens}–${h.closes}`).join(", ");
      return { text: `Ми за адресою ${settings.address}. Працюємо: ${hours}.` };
    }
    case "quiz":
      return { text: quizReply, action: "quiz" };
    case "book":
      return { text: bookReply, action: "booking" };
  }
}
