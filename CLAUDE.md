# CLAUDE.md — Vicelić Boutique Winery website

The owner, Mateo Vicelić (OPG Mateo Vicelić, Dingač, Pelješac), works on this site through Claude Code.
**Reply to him in Croatian**, in plain words. He is not a developer: before asking a technical
question, see if you can decide it yourself, then explain what you did and why.
Start with `PREDAJA.md`: it covers the handover, what is still open, and the launch plan for vicelic.hr.

## Stack
- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + next-intl.
  - Languages: `en` and `hr`, with Croatian path names such as `/hr/degustacije`, `/hr/obitelj`, `/hr/vina`.
- **All copy and data are in `content/*.ts`.** Never hard-code text in components.
  - Every text has `{ en, hr }`.
  - The zod schemas in `src/lib/content-schema.ts` validate content on build.
- Google titles and descriptions: `content/seo.ts` (title up to 65 characters, description up to 160; checked on build).
- Images are named slots in `content/image-slots.ts`; the files are in `public/media/`.
  - Rule (owner): use photos as originals. Never colour-edit them; only resize or crop for the web.
- Booking engine: `src/lib/booking/`.
  - `slots.ts` holds the availability rules: two terraces, plus 30 min preparation after each tasting.
  - `store.ts` handles the database.
  - `deposit.ts` computes the 30 % deposit.
  - `confirm.ts` writes the emails.
  - `pay.ts` creates the Stripe Checkout session.
- Tastings: `content/experiences.ts` (prices, seasons, times, `depositPercent`) and `content/availability.ts` (`terraces`, `prepMinutes`, lead time, hold).
- Shop: `src/lib/shop/`, `content/products.ts`, `content/shipping.ts`.
- Database: Postgres (`DATABASE_URL`).
  - Without it, an embedded PGlite in `.data/` is used.
  - The schema is created on first use in `src/lib/db/index.ts`. Use additive `ALTER ... IF NOT EXISTS` only.
- Payments: Stripe Checkout when keys are set, otherwise a demo checkout. Webhook: `/api/stripe/webhook`.
- Email: Resend (`RESEND_API_KEY`). Without it, emails are written to `.data/outbox/`.
- `/admin`: HTTP Basic auth, user `admin`, password `ADMIN_PASSWORD`, checked in `src/proxy.ts`.

## Checks before every commit
```bash
npx tsc --noEmit
npx eslint src content scripts
npm test
npx tsx scripts/check-content.ts
```
- After changing routes, run `npx next typegen`.
- To test the full flow in a browser, run `npm run build && npm start`, then `node scripts/e2e-booking.mjs` / `node scripts/e2e-shop.mjs`.

## Rules
- Never commit secrets: no `.env*` files, passwords, API keys or the cPanel/WordPress logins. They belong in the host's environment variables.
- Do not invent facts about the estate, its history, awards or prices. If unsure, ask Mateo.
- Keep EN and HR in step. Every new text needs both.
- Keep the design system (colours, fonts, spacing) described in `README.md`.
- Mobile first: test at 390 px width as well as desktop.

## Deploy
- Production target: **Hostinger** (Business or Cloud plan, managed Node.js app connected to GitHub) + **Neon Postgres** (`DATABASE_URL`), with the domain vicelic.hr. See `PREDAJA.md` §2–4 and §6.
  - Settings: Node 22, build `npm run build`, start `npm start`.
  - Vercel also works without code changes; it is the fallback.
- Keep the domain's MX records unchanged: the estate's email depends on them.
- 301 redirects from the old WordPress URLs are in `next.config.ts` (`oldPages`). Add any missing Google Ads landing pages before the switch. After the DNS switch, check that each of them returns 200.
- `scripts/build-static.mjs` and `.github/workflows/pages.yml` only build the static design preview on GitHub Pages. That preview is not needed in production.
