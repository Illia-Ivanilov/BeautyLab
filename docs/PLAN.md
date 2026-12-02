# BeatyLab – Plan

## Goal and audience

Landing page for a fictional beauty salon "Beauty Lab" (Kharkiv), built as a portfolio piece (project #3 after the AI-admin Telegram bot and Instagram Direct bot). Shown to salon owners and freelance clients who judge by visuals.
Success: within 5 seconds a visitor thinks "this person can build a premium, polished website for my business". The booking form works end to end: website → n8n → Google Sheet "Заявки" → Telegram card to the administrator.
Site language: Ukrainian. Docs: English. Full spec: the user's original technical specification (summarised below; ask the user if a detail is missing).

## Stack and hosting

Next.js (App Router) + TypeScript + Tailwind CSS, Framer Motion, Lenis, next/font (Cormorant Garamond + Manrope, Cyrillic + Latin), next/image. pnpm. No CMS, DB or UI kit; components written by hand.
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

- [ ] **6. Polish and deploy.**
  Done when: title "Beauty Lab – салон краси в Харкові", meta description, Open Graph image 1200x630 (via `next/og`), favicon, apple touch icon, JSON-LD `BeautySalon`, `sitemap.xml`, `robots.txt`, `noindex`; responsive pass at 360/390/768/1024/1440/1920 with no layout breaks; keyboard and accessibility pass; reduced-motion pass; `CREDITS.md` complete and all images have Ukrainian `alt`; README (run, env variables, how to change data); Lighthouse mobile Performance 90+, Accessibility 95+, SEO 95+, Best Practices 95+ (LCP < 2.5s, CLS < 0.05); deployed to a public Vercel URL.
  Code part done (SEO/meta, icons, JSON-LD, sitemap/robots, reduced-motion, lazy Lenis, a11y/responsive/image pass, README). Remaining for the user: Lighthouse run, real-device checks, GitHub repo + Vercel deploy, fill authors/licences in `CREDITS.md`.

## Images

The coder downloads free stock photos (Unsplash/Pexels), checks each licence, self-hosts them and records them in `CREDITS.md`. Art direction: warm neutral tones, soft natural light, one consistent low-saturation warm grade, masters' portraits cropped identically, no recognisable public figures. The user replaces any weak photo.

## Content checklist (user provides)

- [ ] Real value of `NEXT_PUBLIC_TELEGRAM_BOT_URL` (in `.env.local`, never in the repo)
- [ ] `N8N_WEBHOOK_URL` and `N8N_WEBHOOK_SECRET` when the n8n webhook exists
- [ ] Replace any stock photo that looks weak
- [ ] GitHub repo and Vercel account (needed at item 6)
- [ ] Compare prices in `data/services.ts` with the Google Sheet "Прайс" and fix differences

## Out of scope

- CMS or admin panel, real booking calendar or Altegio sync, online payment, language switcher, blog, cookie banner, user accounts, analytics.
- Separate tasks, not for the coder here: the n8n webhook workflow (Webhook → validate → Sheet "Заявки" → Telegram admin card), screenshots, screen recordings and the case description (portfolio package).
