# Beauty Lab – Landing Page: Technical Specification

Project #3 of the Beauty Lab portfolio series (after the AI-admin Telegram bot and Instagram Direct bot).
Language of this document: English. Language of the website: Ukrainian.

## 0. How to work with me (for the builder, human or AI)

- I am a frontend developer (React, Next.js, TypeScript, about 1-1.5 years). Do not over-explain basics, but flag any non-obvious decision in one line.
- Work in phases (section 15). Show a visual result after each phase, then wait for my feedback.
- Do not add features beyond this spec. If something would clearly look better or work better, say it in one line and propose it.
- Everything must be free (hosting, fonts, images, tools).

## 1. Goal and success criteria

**Goal.** A landing page for a fictional beauty salon "Beauty Lab" (Kharkiv, Ukraine) that works as a portfolio piece. It will be shown to real salon owners and to freelance clients who judge by visuals, not code.

**The one thing it must achieve.** A visitor opens the page and within 5 seconds thinks: "this person can build a premium, polished, modern website for my business."

**What makes it different from other landing pages.** Most salon landing pages are only pretty. This one has two working features that no template has, and both are demos of the automation services I sell:

1. **"Ask the administrator"**: a real AI assistant embedded in the page (section 6.12).
2. **"Build your look" quiz**: a short interactive quiz that ends in a personalised service set and a pre-filled booking (section 6.5).

**Success criteria**

- Looks like a real premium salon brand, not a template: strong typography, generous whitespace, cohesive photography, subtle but noticeable motion.
- Both signature features work smoothly and look as polished as the rest of the page.
- Fully responsive. Mobile-first: most salon traffic comes from Instagram on phones.
- Lighthouse (mobile): Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+.
- The booking form works end to end: website → Google Sheet "Заявки" → Telegram card to the administrator (section 10).
- Deployed on a public URL (Vercel).

## 2. Context

- Fictional salon, Kharkiv. Services: manicure, pedicure, haircuts, colouring, brows, lashes.
- Data already exists in the Google Sheet "Beauty Lab – данные": price list, masters, FAQ, settings. The landing reuses the same names and structure. For v1 a typed static copy in the repo is fine (section 3, `data/salon.ts`).
- The AI assistant on the page follows the same rules as the existing Telegram bot: answers only from salon data, never invents prices, hands over to the form or a human when unsure.
- The page also links to the existing Beauty Lab Telegram bot ("Or message the administrator in Telegram").
- All content is fictional. A small "Demo project" note in the footer so nobody mistakes it for a real business.
- Free Gemini tier note (inherited from the bot project): Google may use free-tier data for product improvement, so only fictional data is ever used, and the chat tells visitors not to enter personal details.

## 3. Tech stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Framer Motion (reveals, step transitions, interactions); Lenis for smooth scrolling (disable on touch devices if it feels heavy)
- next/font for fonts, next/image for all images
- **Single source of truth:** `data/salon.ts` with typed `services` (name, category, description, duration, price from, tags for the quiz), `masters`, `faq`, `settings`. The site, the quiz and the AI assistant all read from this file. Later it can be synced from the Google Sheet.
- Route Handlers:
    - `POST /api/booking` validates the form and forwards to the n8n webhook (section 10)
    - `POST /api/chat` validates input, calls Gemini and returns the reply (section 6.12)
- Validation with zod on both client and server
- Gemini API (free tier), key only on the server. Model name in env (`GEMINI_MODEL`); the bot project used gemini-3.5-flash-lite, verify the current model name and free quota on the day of building.
- Deploy: Vercel (free tier). Source in a GitHub repo.
- No CMS, no database, no UI kit. Components written by hand so the result does not look like a library default.

## 4. Visual direction: Editorial luxury

Think high-end beauty magazine plus a boutique salon: light, warm, calm, expensive. Lots of air, large serif headlines, big photography, thin lines, very restrained accent colour.

### 4.1 Colour (CSS variables)

- `--bg`: #F7F2EC (warm ivory), main background
- `--surface`: #EFE6DC (sand), alternate sections and cards
- `--ink`: #1E1A17 (espresso), text and dark sections
- `--muted`: #6F655C, secondary text
- `--accent`: #B08D57 (champagne gold), thin lines, small details, hover states
- `--blush`: #E8D3CA, soft highlight shapes
- One dark section (espresso background, ivory text) in the middle of the page for rhythm.
- Contrast: body text against background at least 4.5:1. Gold is decorative only, never for small text on ivory.

### 4.2 Typography

- Display (headings): **Cormorant Garamond** (Cyrillic supported), weights 400-600, with **italic** used for one emphasised word per heading.
- Body and UI: **Manrope** (Cyrillic supported), weights 400-600.
- Verify Cyrillic glyph coverage for every weight used. If a weight lacks Cyrillic, change the font, not the design.
- Fluid scale with `clamp()`: H1 about 56-120px, H2 about 36-72px, body 16-18px, small caps labels 12-13px with letter-spacing 0.12em.

### 4.3 Shapes and details (the "signature")

- **Arch-shaped image masks** (rounded top) used for hero and masters photos. This is the recurring visual motif; the quiz and chat cards reuse it (arch-topped cards).
- Thin 1px lines in gold or ink for dividers and card borders.
- Buttons: primary = ink background, ivory text, subtle gold underline slide on hover; secondary = outlined. Pill or sharp rectangle, pick one and use it everywhere.
- Section labels: small uppercase text with a short line before it, e.g. "— Послуги".
- Grain overlay at very low opacity on the hero for a tactile feel (optional, must not hurt performance).

## 5. Motion and interaction

All motion must feel smooth and intentional, never flashy. Respect `prefers-reduced-motion` (disable parallax and reveals, keep layout identical).

- Page load: hero headline reveals line by line (mask slide-up), image arches fade and scale in.
- Scroll reveals: sections fade and rise 24px with a short stagger.
- Parallax: hero images move at different speeds (subtle, max 40px).
- Marquee strip of services below the hero, slow infinite scroll, pauses on hover.
- Services list: hovering a row shows a floating image preview that follows the cursor (desktop only); tap-to-expand on mobile.
- Masters cards: image zoom 1.04 on hover, name and "Записатися" slide in.
- Before/after slider in the gallery (draggable handle, works with touch).
- Gallery lightbox with keyboard navigation (Esc, arrows).
- Magnetic effect on the main CTA (desktop only, very small radius).
- Counters in the stats strip animate once when entering the viewport.
- Header: transparent over hero, becomes ivory with blur and a thin bottom line after 80px scroll; hides on scroll down, shows on scroll up.
- Quiz and chat motion is specified in their own sections (6.5 and 6.12).

## 6. Page structure

Single page, anchor navigation. Header nav: Послуги, Майстри, Роботи, Відгуки, FAQ, Контакти + button "Записатися".

Section order: Header, Hero, Stats, About, **Quiz**, Services, Signature treatments, Masters, Gallery, How it works, Reviews, FAQ, **Ask the administrator**, Booking, Footer.

### 6.1 Header

Wordmark "Beauty Lab" (serif, with a small gold detail), nav links, CTA. Mobile: burger opening a full-screen menu with large serif links.

### 6.2 Hero

- Full viewport height. Left: small label "Салон краси · Харків", H1, one supporting line, two buttons. Right: collage of 2-3 arch-masked photos with slight offsets and parallax.
- H1: "Краса, що _дихає_ спокоєм" (italic on one word; the builder may propose a better line in the same spirit).
- Subtext: "Манікюр, волосся, брови та вії у просторі, де хочеться залишитися довше."
- Buttons: "Записатися онлайн" (scrolls to form) and "Підібрати образ за 30 секунд" (secondary, scrolls to the quiz).
- Bottom of hero: scrolling marquee "Манікюр · Педикюр · Стрижки · Фарбування · Брови · Вії".

### 6.3 Stats strip

Four numbers with labels: "7 років" на ринку, "4 200+" задоволених клієнток, "4 майстри" топ-рівня, "4.9" середня оцінка. (Demo data.)

### 6.4 About

Split layout: large arch photo on one side, text on the other. Short philosophy paragraph, three small principles with numerals (01 Індивідуальний підхід, 02 Бездоганна стерильність, 03 Матеріали преміум-класу).

### 6.5 Quiz: "Підбери свій образ" (signature feature 1)

**Idea.** A short, beautiful quiz that turns a vague wish into a concrete, bookable service set. It makes the page feel personal and smart, and gives the visitor a reason to interact.

**Placement and look.** Full-width section on sand background after About. One question per screen, big serif question, large option cards (arch-topped, with photo or icon), thin gold progress line on top, "Назад" link. Same quiz opens from the hero secondary button.

**Questions (4 steps, about 30 seconds):**

1. "Для якого приводу?" – Щодня · Побачення · Свято або весілля · Фотосесія · Просто для себе
2. "Що хочемо оновити?" – multi-select: Нігті · Волосся · Брови та вії (at least one required)
3. "Який стиль вам ближчий?" – Природний мінімалізм · Класика · Яскравий акцент · Вишуканий глем
4. "Скільки часу маєте?" – До 1 години · Близько 2 годин · Півдня

**Result screen.**

- Personalised name of the look generated from the answers, e.g. "Ранковий шовк", "Вечірній глем" (a fixed lookup table of 8-12 names by style plus occasion; fallback name if no match).
- Recommended set: 2-4 services from `data/salon.ts` with duration each, total duration (never above the chosen time), total price "від X грн".
- Recommended master(s) matched by specialisation.
- Small moodboard of 3 images matching the style.
- Buttons: "Записатися на цей набір" (scrolls to the form with services, master and a comment prefilled), "Запитати адміністратора про набір" (opens the chat with a prefilled question), "Пройти ще раз".

**Logic.** Deterministic rule engine in `lib/quiz.ts`, no AI. Every service has tags in `data/salon.ts` (areas, styles, occasions, priority). The engine filters by selected areas, scores by style and occasion, then adds services by score while the cumulative duration stays within the time limit. Must be a pure function with unit tests.

**Motion.** Step transitions with `AnimatePresence` (slide plus fade, 300-400ms). Option cards: hover lift, selected state with gold ring and check. Progress line animates smoothly. Result reveal: look name types or masks in, service cards stagger in, price counts up, arch images scale in. Fully keyboard accessible (arrow keys and Enter on options).

**Edge cases.** Going back keeps previous answers. If constraints leave no service (e.g. only "Нігті" with "До 1 години" and every nail service is longer), return the shortest service for that area and show a gentle note. Never show an empty result.

### 6.6 Services (price list)

- Category tabs: Нігті, Волосся, Брови та вії.
- Each row: service name, short description, duration, price "від X грн", hover state with image preview (section 5).
- Data from `data/salon.ts`.
- Each row has a small "Записатися" link that opens the form with the service preselected.

### 6.7 Signature treatments (dark section)

Espresso background. Horizontal scroll or 3-card layout with 3 featured services: large photo, name, one-line benefit, price, CTA. This is the visual "wow" moment of the page.

### 6.8 Masters

Four cards with arch photo, name, specialisation, years of experience, one-line quote. Button "Записатися до майстра" scrolls to the form with the master preselected.

### 6.9 Works / gallery

Masonry grid of 9-12 photos with category filter (Нігті, Волосся, Брови та вії), lightbox, and one before/after slider.

### 6.10 How it works

Three numbered steps with thin connecting line: 1. Залишаєте заявку, 2. Адміністратор підтверджує час, 3. Приходите і відпочиваєте. Under it: a line and button "Або напишіть адміністратору в Telegram" linking to the Beauty Lab bot (URL in an env variable).

### 6.11 Reviews and FAQ

- **Reviews:** carousel or grid of 5-6 fictional reviews: first name, service, short text, 5 stars. Large decorative quote mark. Swipe on mobile.
- **FAQ:** accordion, 7 questions (smooth height animation, one open at a time): запис та скасування, оплата, парковка, гарантія на покриття, стерильність, подарункові сертифікати, діти.

### 6.12 Ask the administrator: AI assistant (signature feature 2)

**Idea.** A working AI administrator embedded in the page. The visitor asks about prices, masters, hours or free time, gets an instant answer, and is then moved into the booking form with the details filled in. It shows salon owners exactly what automation can do for them, on a site that looks as good as the salon wants to look.

**Placement and look.** Full section after FAQ, before Booking. Left: heading "Спитайте адміністратора", one line of text and a small note "Відповідає ШІ-асистент Beauty Lab. Не вводьте особисті дані в чат, для запису скористайтеся формою." Right: an editorial chat card (arch-topped header, ivory surface, thin gold border, serif header with avatar and "Адміністратор Beauty Lab · ШІ" label). A "Спитати адміністратора" link in the header nav and the quiz result both scroll here.

**Chat UI**

- Message bubbles (assistant: sand, user: ink), typing indicator (three soft dots), streamed text so the answer appears progressively, smooth autoscroll, timestamp optional.
- Quick-reply chips under the input: "Скільки коштує манікюр?", "Хто робить брови?", "Де ви знаходитесь?", "Підібрати образ", "Хочу записатися".
- Input with send button, max 300 characters, Enter to send, disabled while waiting.
- Empty state: a friendly first assistant message and the chips.
- Error state: polite message plus Telegram link.

**Behaviour (same rules as the Telegram bot)**

- Answers in the language of the visitor (Ukrainian or Russian), short, warm, like a real administrator, no bureaucratic language.
- Answers **only** from `data/salon.ts`. Never invents prices, services, masters, promotions or free slots. If there is no data: "Уточню у адміністратора" and offers the booking form or the Telegram bot.
- Does not confirm bookings. It collects intent and moves the visitor into the form: "Заповнити заявку" button that scrolls to the form with prefilled service, master, date and time window.
- Does not claim real-time availability. It may suggest time windows but says the administrator confirms the exact time.
- Off-topic or abusive messages: one short polite redirect to salon topics.

**Technical design**

- Chips with fixed questions are answered **locally** from `data/salon.ts` (instant, deterministic, no API call). Only free-text messages go to `POST /api/chat`. This saves free-tier quota and keeps the demo reliable.
- `/api/chat`: validates body with zod (max 300 chars per message, history capped at the last 8 messages), builds a system prompt from `data/salon.ts` and the rules above, calls Gemini with a structured JSON response: `{ reply, intent: "info" | "booking" | "handoff", prefill?: { services[], master?, date?, timeWindow? } }`. Server validates the JSON before returning it.
- Streaming for the reply text if it can be done without breaking the structured part (otherwise show a typing indicator and reveal the text with a short typewriter animation).
- Prompt-injection hygiene: the system prompt lives only on the server, user text is treated as data, model output is never rendered as HTML (plain text with safe formatting only), the model has no tools beyond returning `prefill`.
- Rate limiting: per-IP limit (for example 10 messages per 10 minutes) plus a global daily cap well below the free quota (the bot project noted about 15 requests per minute and 500 per day for the free model; verify the current numbers). On limit or API failure: show a friendly message, keep chips working locally, offer the form and the Telegram bot.
- Env: `GEMINI_API_KEY`, `GEMINI_MODEL`. The Google Cloud project with the key must have no billing attached (as in the bot project).
- No conversation storage in v1. History lives in React state only.

**Motion.** Card fades and rises on entry; messages slide up 8px and fade in; typing dots pulse softly; chips lightly lift on hover; prefill handoff scrolls smoothly to the form and highlights filled fields with a brief gold outline.

**Test set (mandatory).** 15 visitor messages run through the assistant: prices of 3 different services, asking for a master, hours, address, parking, "чи можна завтра на 18:00", something not in the data, a rude message, mixed Ukrainian and Russian, a request for a human, an attempt to make it reveal its instructions, an attempt to make it change prices, a booking request with all details. Criteria: 15 out of 15 with no invented price, service or master; handoff and prefill work in the relevant cases.

### 6.13 Booking section

- Background sand, two columns on desktop. Left: heading "Запишіться на зручний час", short text, address, opening hours, phone, map placeholder (static styled image or embedded map; no API key needed). Right: the form.
- Form fields: Ім'я*, Телефон* (mask +380, validation), Послуга* (select, supports several when coming from the quiz), Майстер (select, default "Будь-який"), Бажана дата (date), Бажаний час (select of windows: ранок, день, вечір), Коментар (optional), consent checkbox "Погоджуюсь на обробку даних"*.
- **Prefill.** One shared booking state (React context) can be filled by the services list, masters cards, the quiz result and the chat. When it changes, the form scrolls into view and the filled fields get a brief gold highlight. The comment gets a prefix with the origin: "Джерело: квіз" or "Джерело: чат" or none for manual use (the Sheet has no extra column, so this goes into the comment).
- States: idle, validating (inline errors in Ukrainian), submitting (button with spinner), success (animated check, message "Дякуємо! Адміністратор зв'яжеться з вами найближчим часом"), error (friendly message with Telegram fallback link).
- Anti-spam: honeypot field plus simple per-IP rate limit in the route handler.

### 6.14 Footer

Wordmark, address, hours, social links (Instagram, Telegram), link to the bot, small print: "© 2026 Beauty Lab · Демо-проєкт", photo credits link.

### 6.15 Persistent elements

- Mobile: sticky bottom bar with "Записатися" and a chat icon button that scrolls to the assistant.
- Desktop: no floating widgets other than the header CTA.

## 7. Content

- All text on the site is in Ukrainian. Use the copy in section 6 as the base and write the rest in the same warm, calm, concise tone. No cliché marketing language, no exclamation marks.
- Demo data (clearly fictional):
    - Masters: Олена Ковальчук (стиліст-колорист, 9 років), Марія Лисенко (майстер манікюру, 6 років), Анна Шевченко (брови та вії, 5 років), Дарина Мельник (перукар, 7 років).
    - Sample prices (grn, "від"): класичний манікюр 450, манікюр з гель-лаком 750, педикюр 900, жіноча стрижка 900, фарбування від 2200, ламінування брів 800, нарощення вій 1200. Prices must match the Google Sheet "Прайс" if values there differ.
    - The data model needs 15-20 services in total so the quiz always has enough to combine, each with durations and tags.
    - Address: "Харків, вул. Сумська, 00 (демо)". Hours: Пн-Сб 10:00-20:00, Нд 11:00-18:00.

## 8. Images

- Source: free stock (Unsplash, Pexels). Check the licence of every image, keep a `CREDITS.md` and a small credits link in the footer.
- Art direction: warm neutral tones, soft natural light, minimal props, no harsh flash, no heavy filters. Pick one consistent colour grade (slightly warm, low saturation) and apply the same treatment to all images.
- Search keywords: "nail art minimal beige", "hair salon interior warm", "brow lamination", "eyelash extension close up", "beauty salon luxury interior", "hairdresser natural light".
- Quiz style cards need one image per style (natural minimalism, classic, bold accent, refined glam) plus moodboard images per style.
- Masters portraits: neutral stock portraits, same background tone, cropped identically. Avoid recognisable public figures.
- Technical: download and self-host, convert to WebP/AVIF through `next/image`, hero image preloaded, all others lazy, explicit width and height to avoid layout shift, meaningful Ukrainian `alt` text.

## 9. Responsive and accessibility

- Mobile-first. Breakpoints: 390 (design base), 768, 1024, 1440. Check 360px width too.
- Max content width 1280px, 12-column grid on desktop, 4 columns on mobile.
- Touch targets at least 44px. No hover-only functionality (every hover effect has a tap equivalent).
- Semantic HTML (`header`, `main`, `section` with headings, `footer`), visible focus rings, full keyboard navigation, ARIA for accordion, tabs, lightbox, quiz (radio and checkbox groups with labels) and chat (`aria-live="polite"` for new messages, labelled input and send button), and form errors.
- `lang="uk"` on `<html>`.

## 10. Form integration (website → Sheet → Telegram)

The existing n8n workflow handles Telegram and Instagram requests. Add a **third entry point**: a Webhook node for the website.

**Payload sent by the Next.js route handler (JSON):**
`{ name, phone, services[], master, date, timeWindow, comment, source: "website", createdAt }`
(`services` is joined into one string for the Sheet column "Услуга".)

**n8n side (separate small task, after the landing is ready):**

- Webhook (POST) → validate → append row to sheet "Заявки" with Status "новая", Source "website", Chat ID and Username empty → send the same admin card to Telegram with buttons Підтвердити / Перезвонити / Відмінити.
- For website requests the "confirm" action cannot message the client in Telegram; it only updates the status in the sheet.

**Environment variables:** `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET` (sent as a header and checked in n8n), `NEXT_PUBLIC_TELEGRAM_BOT_URL`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `DEMO_MODE`.

**Important limitation.** n8n runs locally in Docker behind an ngrok domain, so the live booking form reaches the Sheet and Telegram only while my PC, Docker and ngrok are running. Therefore:

- `DEMO_MODE` env flag. When the webhook is unreachable or `DEMO_MODE=true`, the form still shows the success state and logs the request server-side, so the public demo never looks broken.
- For promo videos and calls with clients, I run the full chain live.
- The AI assistant does **not** depend on n8n (it runs in a Vercel route), so it works whenever the site is up, within the free API limits.

## 11. SEO and meta

- Title: "Beauty Lab – салон краси в Харкові" (demo), meta description, Open Graph image (generated or designed, 1200x630), favicon and apple touch icon.
- JSON-LD `BeautySalon` schema (fictional data), `sitemap.xml`, `robots.txt`.
- Add `noindex` while it is a demo, so a fictional business does not appear in search results.

## 12. Performance budget

- LCP under 2.5s on mobile 4G, CLS under 0.05, total JS as small as reasonable (lazy-load lightbox, slider, Lenis, and load the quiz and chat code with dynamic import when the section nears the viewport).
- The chat never calls the API on page load, only after the first free-text message.
- Fonts: only Cyrillic and Latin subsets, `display: swap`.
- No heavy video in the hero; static images only (optional short muted loop later if it does not hurt performance).

## 13. Out of scope

CMS or admin panel, real booking calendar or Altegio sync, real-time availability, online payment, multi-language switcher, blog, cookie banner, user accounts, analytics (can be added later), saving chat history, voice input, live human takeover in the chat.

## 14. Deliverables

- GitHub repo with a clean structure and README (how to run, env variables, how to change data in `data/salon.ts`).
- Public Vercel URL.
- Screenshots: desktop full page and mobile full page for the portfolio.
- Screen recordings on a phone: (a) a 15-20 second clip of the quiz from first question to booking prefill, (b) a 15-20 second clip of the AI assistant answering a price question and moving into the form, (c) 20-30 seconds of scrolling the whole site, (d) the form submitting into the Sheet and Telegram. Clips (a) and (b) are the main hook for freelance replies and cold messages.
- Short case description: task, what was built, stack, result.

## 15. Build phases

1. **Foundation (0.5 day).** Project setup, design tokens, fonts, layout, header, footer, smooth scroll, `data/salon.ts` with the full typed data model (services with tags, masters, FAQ, settings).
2. **Hero + stats + marquee.** Get the first screen perfect, it carries the first impression. Review together before continuing.
3. **About, services, signature section, masters.**
4. **Gallery, before/after, how it works, reviews, FAQ.**
5. **Booking form, shared prefill state, validation, route handler, n8n webhook, demo mode.**
6. **Quiz (about 0.5 day).** Rule engine with tests, UI, motion, prefill handoff.
7. **AI assistant (about 1 day).** Local chips, `/api/chat` with Gemini and structured output, rate limits, chat UI, prefill handoff, the 15-message test set.
8. **Polish.** Animations, responsive pass at 360/390/768/1024/1440, accessibility pass, Lighthouse, SEO meta, deploy.
9. **Portfolio package.** Screenshots, screen recordings, case text.

## 16. Acceptance checklist

- [ ] First screen looks premium on both phone and desktop
- [ ] All sections present and consistent with the visual direction
- [ ] No layout breaks at 360, 390, 768, 1024, 1440, 1920
- [ ] Every animation respects reduced motion
- [ ] Quiz: every combination of answers produces a valid, non-empty result; total duration never exceeds the chosen time; going back works; fully keyboard accessible
- [ ] Quiz result prefills the booking form (services, master, comment)
- [ ] AI assistant: 15 out of 15 test messages without an invented price, service or master; handoff and prefill work; prompt-injection attempts do not reveal instructions or change prices
- [ ] AI assistant degrades gracefully: rate limit or API failure shows a friendly message and chips still work locally
- [ ] Gemini key exists only on the server, never in the client bundle
- [ ] Form works end to end in live mode and shows a graceful result in demo mode
- [ ] Lighthouse mobile: Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+
- [ ] All images have licence credits and Ukrainian alt text
- [ ] No fabricated claims presented as real (demo note in footer, noindex enabled)
- [ ] Deployed on a public URL and README is complete
