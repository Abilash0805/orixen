# Orixen Digital website

Marketing site for Orixen Digital: website design, custom POS software, management software and QR digital menus.

Built with Next.js 15 (App Router), React 19, TypeScript and Tailwind CSS. Every page is statically pre-rendered.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Where things live

| What | File |
| --- | --- |
| Business details (name, domain, phone, email, city) | `lib/site.ts` |
| Process steps, industries, home page FAQ | `lib/site.ts` |
| Service pages: titles, descriptions, features, FAQs | `lib/services.ts` |
| Home page | `app/page.tsx` |
| Service page template (`/services/[slug]`) | `app/services/[slug]/page.tsx` |
| Product mockups (POS, receipt, dashboard, website, QR menu) | `components/mockups/` |
| Social share images (generated at build time) | `app/opengraph-image.tsx`, `lib/og.tsx` |
| Sitemap and robots.txt | `app/sitemap.ts`, `app/robots.ts` |

To add a service page, add an entry to `SERVICES` in `lib/services.ts`. It gets its own URL, metadata, structured data, sitemap entry and share image automatically.

## Environment variables (optional)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain, e.g. `https://orixendigital.com`. Defaults to `https://orixendigital.vercel.app`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token. |

## SEO checklist outside the code

- Connect a custom domain and set `NEXT_PUBLIC_SITE_URL`.
- Verify the site in Google Search Console and submit `/sitemap.xml`.
- Create and verify a Google Business Profile with the same name, phone and city as `lib/site.ts`.
- Ask happy clients for Google reviews.
- Add real project case studies as they are completed.
