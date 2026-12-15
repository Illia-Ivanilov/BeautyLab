# Decisions

One line each: date – decision – reason.

2026-12-02 – Next.js, TypeScript, Tailwind, Framer Motion, Lenis are approved as dependencies – named in the user's spec, so the "no new dependency" rule is satisfied for them; anything else needs asking.
2026-12-02 – Package manager pnpm – CLAUDE.md already assumes it.
2026-12-02 – Plan items follow spec phases 1–6, one review stop after each – spec section 0 asks to show a result after each phase.
2026-12-02 – Buttons are sharp rectangles, not pills – fits the editorial luxury direction; spec allowed either.
2026-12-02 – Open Graph image generated with `next/og` – no design tool needed, no new dependency.
2026-12-02 – Services/masters/FAQ use the spec's demo data, not the Google Sheet – user's choice; mismatches are a one-file fix in `data/`.
2026-12-02 – Coder downloads stock photos itself; the user replaces weak ones – user's choice.
2026-12-02 – n8n workflow and portfolio package (phase 7) are outside this plan – separate tasks per spec.
2026-12-02 – docs/SPEC.md (extended spec with quiz and AI assistant) is the source of truth; PLAN.md items 5b, 6, 7 added, polish and deploy moved to item 8 – user added the spec after items 1–5 were built.
2026-12-02 – zod approved as a dependency – spec names it; one shared schema for the booking form and /api/chat.
2026-12-02 – Gemini is called with plain `fetch`, no SDK – one call with structured JSON does not need a dependency.
2026-12-02 – The user puts GEMINI_API_KEY and GEMINI_MODEL in their local env file; agents never read or print them – hard constraint on secrets.
2026-12-02 – Assistant reply is revealed with a typewriter animation, not streamed – spec allows it and it keeps the structured JSON part simple.
2026-12-02 – Rate limits (per IP and global daily cap) are in-memory – fine for a demo, resets on cold start.
2026-12-02 – Quiz style and moodboard photos reuse existing photos or placeholders for now – user said content matters less than showing what is possible.
2026-12-02 – Deploy and Lighthouse wait until the quiz and assistant exist – both change the page weight and the a11y surface.
2026-12-15 – Keep `noindex`; Lighthouse SEO 66 is accepted instead of 95+ – fictional demo salon must not show up in search; noindex is the only failing SEO audit.
2026-12-15 – Deployed to Vercel at https://beautylabo.vercel.app, connected to the BeautyLab GitHub repo – auto-deploy on push to main; site URL falls back to VERCEL_PROJECT_PRODUCTION_URL.
