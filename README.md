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
| Industry pages (`/industries/[slug]`): restaurant, retail, clinic, school, salon, service businesses | `lib/industries.ts` |
| About and Contact pages | `app/about/page.tsx`, `app/contact/page.tsx` |
| Shared SEO helpers (metadata, breadcrumbs, WebPage and FAQ schema) | `lib/seo.ts` |
| AI-search summaries (`/llms.txt`, `/llms-full.txt`) | `lib/llms.ts` |
| Official profiles for schema `sameAs` (Google Business, LinkedIn, Instagram...) | `SAME_AS` in `lib/site.ts` |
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
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools verification token (Bing also feeds ChatGPT search and Copilot). |

## SEO checklist outside the code

The code covers on-page SEO, structured data, local signals and AI-search files. Rankings also depend on things only the business owner can do:

1. **Domain.** Connect a custom domain (e.g. `orixendigital.com`) and set `NEXT_PUBLIC_SITE_URL`. Search engines trust a real domain more than a `vercel.app` address.
2. **Google Search Console.** Verify the site, submit `/sitemap.xml`, and request indexing for the home, service and industry pages.
3. **Bing Webmaster Tools.** Verify and submit the sitemap. ChatGPT search and Microsoft Copilot rely on Bing's index.
4. **Google Business Profile.** Category "Software company" or "Website designer", the same name, phone and city as `lib/site.ts`, service areas, photos, and a link to the site. Add the profile URL to `SAME_AS`.
5. **Reviews.** Ask every happy client for a Google review that mentions what you built ("restaurant billing software", "website").
6. **Listings (citations).** Justdial, Sulekha, IndiaMART, Clutch, GoodFirms, LinkedIn company page. Use exactly the same name, phone and city everywhere, and add each profile URL to `SAME_AS`.
7. **Case studies.** Add real projects with the client's business type and city as they are completed. These are the strongest pages for both Google and AI answers.
