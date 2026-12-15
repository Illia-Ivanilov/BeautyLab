# BeatyLab – Plan

## Goal and audience

Landing page for a fictional beauty salon "Beauty Lab" (Kharkiv), built as a portfolio piece (project #3 after the AI-admin Telegram bot and Instagram Direct bot). Shown to salon owners and freelance clients who judge by visuals.
Success: within 5 seconds a visitor thinks "this person can build a premium, polished website for my business". The booking form works end to end: website → n8n → Google Sheet "Заявки" → Telegram card to the administrator.
What sets it apart: two working demos of the automation services the user sells: a "Підбери свій образ" quiz that ends in a pre-filled booking, and an embedded AI assistant "Ask the administrator" (Gemini, answers only from salon data).
Site language: Ukrainian. Docs: English. Full spec: `docs/SPEC.md` (source of truth; the items below are its build phases).

## Stack and hosting

Next.js (App Router) + TypeScript + Tailwind CSS, Framer Motion, Lenis, next/font (Cormorant Garamond + Manrope, Cyrillic + Latin), next/image, zod (validation on client and server; approved by the user), Gemini API called with plain `fetch` (no SDK), key only on the server. pnpm. No CMS, DB or UI kit; components written by hand.
Hosting: Vercel free tier, source on GitHub. Everything free (fonts, images, tools).

## Rules for every item

- Visual direction "editorial luxury": ivory `#F7F2EC`, sand `#EFE6DC`, espresso `#1E1A17`, muted `#6F655C`, gold `#B08D57` (decorative only), blush `#E8D3CA`; arch-shaped image masks, 1px lines, sharp-rectangle buttons, section labels "— Послуги".
- Mobile-first (390 base; check 360, 768, 1024, 1440, 1920). Touch targets ≥ 44px, no hover-only functionality.
- All motion respects `prefers-reduced-motion`. Semantic HTML, visible focus, `lang="uk"`.
- Ukrainian copy: warm, calm, concise, no clichés, no exclamation marks.
- Do not add features beyond this plan; propose improvements in one line instead.
- After each item: show a visual result and wait for the user's feedback before starting the next.

## Items

- [x] **1. Foundation.** Project setup, design tokens (CSS variables), fonts, layout, header, footer, Lenis.
  Done when: `pnpm dev` runs; header is transparent at top, ivory with blur and a bottom line after 80px, hides on scroll down and shows on scroll up; mobile burger opens a full-screen menu with large serif links; footer has wordmark, address, hours, socials, bot link, "© 2026 Beauty Lab · Демо-проєкт", credits link; Cyrillic renders in every font weight used; `pnpm lint`, `typecheck` pass.

- [x] **2. Hero, stats strip, marquee.**
  Done when: full-viewport hero with label "Салон краси · Харків", H1 "Краса, що *дихає* спокоєм", subtext, buttons "Записатися онлайн" / "Переглянути послуги", collage of 2–3 arch-masked photos with parallax (max 40px); H1 reveals line by line, arches fade and scale in; magnetic CTA (desktop only); services marquee pauses on hover; stats strip (7 років, 4 200+, 4 майстри, 4.9) with counters that animate once; hero image preloaded; looks premium at 390 and 1440.

- [x] **3. Services, signature section, masters (+ About).**
  Done when: About has arch photo, philosophy paragraph and three principles (01–03); Services has tabs (Нігті / Волосся / Брови та вії) with rows (name, description, duration, "від X грн") from typed `data/services.ts`, desktop hover shows a cursor-following image preview, mobile tap-to-expand, each row's "Записатися" preselects the service in the form; dark espresso section with 3 featured treatments; 4 master cards (arch photo, specialisation, years, quote, hover zoom 1.04, "Записатися до майстра" preselects the master). Data matches spec section 7.

- [x] **4. Gallery, before/after, how it works, reviews, FAQ.**
  Done when: masonry of 9–12 photos with category filter; lightbox with Esc/arrows and ARIA; draggable before/after slider that works with touch; 3 numbered steps with connecting line plus "Або напишіть адміністратору в Telegram" button using `NEXT_PUBLIC_TELEGRAM_BOT_URL`; 5–6 fictional reviews, swipeable on mobile; FAQ accordion with 7 questions, one open at a time, smooth height animation, ARIA; lightbox, slider and Lenis are lazy-loaded.

- [x] **5. Booking form, route handler, demo mode, mobile bar.**
  Done when: sand section with address, hours, phone, map placeholder and the form (Ім'я*, Телефон* with +380 mask, Послуга*, Майстер default "Будь-який", дата, час: ранок/день/вечір, коментар, consent*); states idle / validating (inline Ukrainian errors, ARIA) / submitting (spinner) / success (animated check, message from spec) / error (message plus Telegram fallback link); honeypot and per-IP rate limit; route handler validates and POSTs `{ name, phone, service, master, date, timeWindow, comment, source: "website", createdAt }` to `N8N_WEBHOOK_URL` with `N8N_WEBHOOK_SECRET` header; with `DEMO_MODE=true` or unreachable webhook it logs server-side and still shows success; sticky mobile bottom bar with "Записатися" and Telegram icon; `.env.example` lists all variables; one test for the route handler validation.

- [x] **5b. Single data file and shared booking state.** Refactor only; no new visuals.
  Done when: `data/salon.ts` is the single typed source (`services` with name, category, description, duration, price from, tags for the quiz: areas, styles, occasions, priority; `masters`, `faq`, `settings`), 15–20 services in total with durations and tags, existing prices kept; site sections and the booking route read from it (old `data/services.ts`, `masters.ts`, `faq.ts` removed, no duplicates); a shared booking context (React context) can be filled by service rows, master cards, quiz and chat, and when it changes the form scrolls into view and the filled fields get a brief gold highlight (reduced motion: no animation); the comment gets a prefix "Джерело: квіз" / "Джерело: чат" or none; Послуга supports several services; payload becomes `{ name, phone, services[], master, date, timeWindow, comment, source: "website", createdAt }`; validation moved to zod (shared schema for client and server, replaces the hand-written one in `lib/booking.ts`, tests kept and updated); existing `/?service=` and `/?master=` links replaced by the context; `pnpm lint && pnpm typecheck && pnpm test` pass.

- [x] **6. Quiz "Підбери свій образ".**
  Done when: full-width sand section after About (anchor `#quiz`), hero secondary button becomes "Підібрати образ за 30 секунд" and scrolls to it; one question per screen, 4 steps from SPEC 6.5 (привід; що оновити, multi-select, at least one; стиль; час), big serif question, arch-topped option cards with photo or icon, thin gold progress line, "Назад" keeps answers; result screen with a look name (fixed lookup of 8–12 names by style plus occasion, with a fallback), 2–4 services from `data/salon.ts` with duration each, total duration never above the chosen time, total price "від X грн", recommended master(s) by specialisation, 3-image moodboard by style, buttons "Записатися на цей набір" (fills the booking context with services, master and comment, then scrolls to the form), "Запитати адміністратора про набір" (opens the chat with a prefilled question once item 7 exists; until then it scrolls to the chat anchor), "Пройти ще раз"; logic is a pure function in `lib/quiz.ts` with `node:test` unit tests covering every combination of answers (non-empty result, duration within limit, fallback to the shortest service for the area plus a gentle note); step transitions with Framer Motion `AnimatePresence` (slide + fade 300–400ms), card hover lift, selected state with gold ring and check, result reveal with stagger; fully keyboard accessible (radio/checkbox groups with labels, arrows and Enter); reduced motion respected; quiz code loaded by dynamic import when the section nears the viewport. Style photos: reuse existing photos or placeholders, listed for the user in the report.

- [x] **7. AI assistant "Спитайте адміністратора".**
  Done when: section after FAQ and before Booking (anchor `#ask`), header nav link "Спитати адміністратора" and the mobile bar's chat icon (replaces the Telegram icon) scroll to it; left column with heading, one line of text and the note "Відповідає ШІ-асистент Beauty Lab. Не вводьте особисті дані в чат, для запису скористайтеся формою."; right an editorial chat card (arch-topped header, ivory surface, gold border, avatar and label "Адміністратор Beauty Lab · ШІ"); bubbles (assistant sand, user ink), typing indicator, typewriter reveal of the reply, autoscroll, `aria-live="polite"`, labelled input and send button, input max 300 chars, Enter sends, disabled while waiting; chips "Скільки коштує манікюр?", "Хто робить брови?", "Де ви знаходитесь?", "Підібрати образ", "Хочу записатися" are answered locally from `data/salon.ts` with no API call; free text goes to `POST /api/chat`: zod-validated body (max 300 chars per message, history capped at the last 8), system prompt built on the server from `data/salon.ts` and the rules of SPEC 6.12 (answers only from data, never invents prices, services, masters or slots, does not confirm bookings, replies in the visitor's language, short redirect for off-topic or abusive text), Gemini called with `fetch` and a structured JSON response `{ reply, intent: "info" | "booking" | "handoff", prefill?: { services[], master?, date?, timeWindow? } }` that the server validates before returning; model name from `GEMINI_MODEL` (check the current name and free quota on the day of building; say what was found); key from `GEMINI_API_KEY` only on the server, never in the client bundle; model output rendered as plain text only; per-IP limit (e.g. 10 messages per 10 minutes) and a global daily cap well below the free quota (in-memory, `ponytail:` comment naming the ceiling); on limit or API failure a friendly message, chips keep working, offer the form and the Telegram bot; "Заповнити заявку" button on `booking` intent fills the booking context and scrolls to the form; no chat history stored, no API call on page load; chat code loaded by dynamic import when the section nears the viewport; `.env.example` lists `GEMINI_API_KEY` and `GEMINI_MODEL`; the 15-message test set from SPEC 6.12 is a script in `scripts/` (run by hand with the user's key from the environment; the agent never reads or prints the key) plus a unit test for the prompt/response validation with no network; reduced motion respected.

- [ ] **8. Polish and deploy.**
  Done when: title "Beauty Lab – салон краси в Харкові", meta description, Open Graph image 1200x630 (via `next/og`), favicon, apple touch icon, JSON-LD `BeautySalon`, `sitemap.xml`, `robots.txt`, `noindex`; responsive pass at 360/390/768/1024/1440/1920 with no layout breaks; keyboard and accessibility pass; reduced-motion pass; `CREDITS.md` complete and all images have Ukrainian `alt`; README (run, env variables, how to change data); Lighthouse mobile Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+ (LCP < 2.5s, CLS < 0.05); deployed to a public Vercel URL.
  Code part done before the quiz and assistant existed (SEO/meta, icons, JSON-LD, sitemap/robots, reduced-motion, lazy Lenis, a11y/responsive/image pass, README). A11y, reduced-motion (code review) and responsive (360–1920) pass for the quiz and chat done 2026-12-15; `GEMINI_*` in the README. Deployed 2026-12-15 to https://beautylabo.vercel.app; Lighthouse mobile 100/100/100, SEO 66 only because of `noindex` (accepted, see decisions.md). Remaining for the user: real-device checks, fill authors/licences in `CREDITS.md`.

## Images

The coder downloads free stock photos (Unsplash/Pexels), checks each licence, self-hosts them and records them in `CREDITS.md`. Art direction: warm neutral tones, soft natural light, one consistent low-saturation warm grade, masters' portraits cropped identically, no recognisable public figures. The user replaces any weak photo.

## Content checklist (user provides)

- [ ] Real value of `NEXT_PUBLIC_TELEGRAM_BOT_URL` (in `.env.local`, never in the repo)
- [ ] `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET` when the n8n webhook exists
- [ ] Replace any stock photo that looks weak
- [ ] `GEMINI_API_KEY` and `GEMINI_MODEL` in `.env.local` (Google Cloud project without billing), needed at item 7
- [ ] GitHub repo and Vercel account (needed at item 8)
- [ ] Compare prices in `data/salon.ts` with the Google Sheet "Прайс" and fix differences
- [ ] Photos for the quiz: one per style (natural minimalism, classic, bold accent, refined glam) plus moodboards; until then placeholders and reused photos

## Out of scope

- CMS or admin panel, real booking calendar or Altegio sync, real-time availability, online payment, language switcher, blog, cookie banner, user accounts, analytics, saving chat history, voice input, live human takeover in the chat.
- Separate tasks, not for the coder here: the n8n webhook workflow (Webhook → validate → Sheet "Заявки" → Telegram admin card), screenshots, screen recordings and the case description (portfolio package).
