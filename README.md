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
| `GEMINI_API_KEY` | server | Gemini key for the chat assistant; never `NEXT_PUBLIC_`, never in client code |
| `GEMINI_MODEL` | server | Gemini model id, for example `gemini-3.5-flash-lite`; no default, chat shows its error message when unset |
| `DEMO_MODE` | server | `true` logs requests instead of calling the webhook; the form still shows success |
| `NEXT_PUBLIC_SITE_URL` | public | Public origin for canonical URL, Open Graph and sitemap; on Vercel defaults to the production domain, locally to `http://localhost:3000` |

## Changing content

- Salon data lives in one file, `data/salon.ts`: `services` (name, category, description, `duration` in minutes, `priceFrom`, quiz `tags`: areas, styles, occasions, priority), `masters` (set `image`, for example `/images/master-olena.jpg`, to replace the monogram placeholder; use identical 3:4 crops), `faq` and `settings` (address, phone, opening hours, JSON-LD data). The booking form and `/api/booking` accept only service and master ids from this file, so add a service there and it appears in the price list and the form.
- Texts, nav, stats, SEO copy and section headings: `data/site.ts`. Reviews: `data/reviews.ts`.
- Photos live in `public/images`. Replace a file under the same name, or add one and point to it from the data file. Gallery items and the before/after pair: `data/gallery.ts`. Record every photo in `CREDITS.md`.

## Chat assistant

Section `#ask` ("Спитайте адміністратора"). The five chips are answered in the browser from `data/salon.ts` (`lib/chat-local.ts`, no API call). Free text goes to `POST /api/chat`, which validates the body (zod, 300 characters per message, last 8 messages), builds the system prompt from `data/salon.ts` on the server (`lib/chat.ts`), calls the Gemini `generateContent` REST endpoint with `fetch` and asks for JSON `{ reply, intent, prefill }`. The server validates that JSON, drops unknown service and master ids and returns it; the reply is rendered as plain text. An intent `booking` shows "Заповнити заявку", which fills the booking form. Limits: 10 messages per IP per 10 minutes and 200 per day (in memory, per server instance, in `app/api/chat/route.ts`). No history is stored.

- The Google Cloud project that owns the key must have no billing attached, so the free quota can never turn into a charge.
- On the free tier Google may use prompts to improve its products. The demo uses fictional data only, and the chat tells visitors not to enter personal details.
- Test set: start `pnpm dev` with the key in your own `.env.local`, then run `pnpm chat:test` (or `pnpm chat:test http://localhost:3001`). It sends the 15 visitor messages from the spec, prints reply, intent and prefill, and exits non-zero when a reply has a price, service or master name that is not in the data, or leaked prompt text. It needs Node 22.18 or newer and spends 15 requests; with the per-IP limit it waits out the 10 minute window, so the run takes a few minutes. Unit tests (`pnpm test`) need no network or key.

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
