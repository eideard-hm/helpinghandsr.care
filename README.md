# ZeinMotion™ - Premium Massage at Home in Abu Dhabi

Coming-soon page for ZeinMotion™, the home massage service in Abu Dhabi, while the new website is prepared. It shows the logo, a short notice and a WhatsApp booking button.

- Website: https://zeinmotion.vercel.app
- Instagram: https://www.instagram.com/zeinmotionuae/
- Facebook: https://web.facebook.com/ZeinMotion/

## Stack

Next.js (App Router, Turbopack), React, Tailwind CSS 4 and Playwright for end-to-end tests.

## Getting started

```bash
pnpm install
pnpm dev
```

The site runs at http://localhost:3000.

## Environment variables

| Variable                 | Purpose                                                       |
| ------------------------ | ------------------------------------------------------------- |
| `NEXT_PUBLIC_WHATSAPP`   | WhatsApp number in international format, digits only          |
| `NEXT_PUBLIC_WA_MESSAGE` | Pre-filled WhatsApp message (a default is used when missing)  |
| `NEXT_PUBLIC_BRAND_SEO`  | Plain brand name used in titles and alt text                  |
| `NEXT_PUBLIC_SITE_URL`   | Canonical URL for metadata, the sitemap and Open Graph images |

## Scripts

| Command         | What it does                                                |
| --------------- | ----------------------------------------------------------- |
| `pnpm dev`      | Development server                                          |
| `pnpm build`    | Production build                                            |
| `pnpm start`    | Serve the production build                                  |
| `pnpm lint`     | ESLint                                                      |
| `pnpm test:e2e` | Playwright end-to-end suite on desktop and mobile viewports |

### End-to-end tests

Install the browser once with `pnpm exec playwright install chromium`. The suite reuses a server already running on port 3000, or starts `pnpm dev` (the production build in CI). Set `E2E_BASE_URL` to test a deployed site instead.

## Editing content

- The page copy lives in `src/components/ui/coming-soon.tsx`; titles and share text in `src/metadata/main.ts`.
- `SITE_UPDATED_AT` in `src/data/site.ts`: bump it whenever the published copy changes. It feeds the sitemap.
