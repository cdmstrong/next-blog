# ChinaBuddy

Multilingual services website for foreigners in China, built on Next.js 15.

## Structure

- `/[locale]/` — localized public site (locales: `en`, `ja`, `ko`, `es`)
- `/en/services/factory-visit`, `/en/services/doctor-visit`, `/en/services/supplier-sourcing` — service detail pages
- `/[locale]/guides/` — SEO guides section backed by MDX files in `src/content/guides/` (old `/blog` URLs redirect here)
- `/[locale]/search` + `/api/search` — unified search across services and guides
- `/admin` — existing content management backend (blog posts, resources, API keys)
- `/sitemap.xml`, `/robots.ts` — SEO, one sitemap entry per locale and service

Root `/` redirects to `/en`.

## Key files

| File | Purpose |
|---|---|
| `src/lib/site.ts` | Brand constants, domain, contact info, locale list |
| `src/lib/i18n.ts` | UI translations for all 4 languages |
| `src/lib/services.ts` | Service content, per-language, with pricing placeholders |
| `src/content/guides/` | SEO guides (MDX) — 6 English articles about factory visits, doctors, sourcing, visa, payments |
| `src/lib/guides.ts` | Guide loader (reads `src/content/guides/`) |
| `src/components/SiteNavbar.tsx` | Nav + language switcher |
| `src/components/ContactCta.tsx` | Email + WhatsApp conversion block |
| `src/app/[locale]/` | Localized pages |

## Before launch

1. **Contact details** — replace `hello@getchinabuddy.com` and the WhatsApp number in `src/lib/site.ts`.
2. **Service content** — all service copy in `src/lib/services.ts` is placeholder marketing copy; replace with real service descriptions, inclusions, process steps, and FAQs.
3. **Guide content** — 6 English SEO guides are in `src/content/guides/`. Add more via `/admin/blog` (they're stored as MDX and appear on all locales).
4. **Domain** — DNS for `getchinabuddy.com` points to this app; `SITE_URL` in `src/lib/site.ts`, `src/app/layout.tsx`, and API docs examples.
5. **Admin password** — change the default admin credentials (see `data/admin.json` and `/admin/settings`).

## Development

```bash
npm install
npm run dev      # http://localhost:3000 → redirects to /en
npm run build && npm run start
```

Docker deployment via existing `Dockerfile` / `docker-compose.yml` / `deploy.sh` still works.
