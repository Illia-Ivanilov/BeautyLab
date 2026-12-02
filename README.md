# Beauty Lab

Landing page for a fictional beauty salon in Kharkiv, built as a portfolio piece. Ukrainian site, with an online booking form that posts to an n8n webhook. Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lenis.

## Run

```
pnpm install
pnpm dev                                   # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test   # checks
```

## Environment variables

Copy `.env.example` to `.env.local`. Never commit real values.

| Variable | Where | Purpose |
| -------- | ----- | ------- |
| `NEXT_PUBLIC_TELEGRAM_BOT_URL` | public | Administrator bot link (footer, mobile bar, booking fallback) |
| `N8N_WEBHOOK_URL` | server | n8n webhook that receives booking requests |
| `N8N_WEBHOOK_SECRET` | server | Sent to the webhook as a header |
| `DEMO_MODE` | server | `true` logs requests instead of calling the webhook; the form still shows success |
| `NEXT_PUBLIC_SITE_URL` | public | Public origin for canonical URL, Open Graph and sitemap; defaults to `http://localhost:3000` |

## Changing content

- Salon data lives in one file, `data/salon.ts`: `services` (name, category, description, `duration` in minutes, `priceFrom`, quiz `tags`: areas, styles, occasions, priority), `masters` (set `image`, for example `/images/master-olena.jpg`, to replace the monogram placeholder; use identical 3:4 crops), `faq` and `settings` (address, phone, opening hours, JSON-LD data). The booking form and `/api/booking` accept only service and master ids from this file, so add a service there and it appears in the price list and the form.
- Texts, nav, stats, SEO copy and section headings: `data/site.ts`. Reviews: `data/reviews.ts`.
- Photos live in `public/images`. Replace a file under the same name, or add one and point to it from the data file. Gallery items and the before/after pair: `data/gallery.ts`. Record every photo in `CREDITS.md`.

## Booking webhook payload

`POST /api/booking` validates the form, then sends this JSON to `N8N_WEBHOOK_URL` with the `N8N_WEBHOOK_SECRET` header:

```json
{
  "name": "string",
  "phone": "+380XXXXXXXXX",
  "services": ["service id", "..."],
  "master": "master id or empty",
  "date": "YYYY-MM-DD or empty",
  "timeWindow": "morning | day | evening | empty",
  "comment": "string",
  "source": "website",
  "createdAt": "ISO timestamp"
}
```

## Deploy (Vercel)

1. Import the GitHub repo into Vercel (framework preset: Next.js, no extra settings).
2. Set the environment variables above, including `NEXT_PUBLIC_SITE_URL` with the final URL.
3. The site is a demo and ships with `noindex`: `robots` in `app/layout.tsx` and `disallow: "/"` in `app/robots.ts`. Remove both when going real.

## Photos

Stock photos from Unsplash/Pexels, self-hosted. Authors and licences are listed in `CREDITS.md`; check each licence before commercial use.
