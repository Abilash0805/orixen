import type { Metadata, Viewport } from "next";
import { Instrument_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollEffects from "@/components/motion/ScrollEffects";
import { CONTACT, GEO, SAME_AS, SITE, absoluteUrl } from "@/lib/site";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { SERVICES } from "@/lib/services";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const DEFAULT_TITLE = `Website Design, Custom POS & Management Software in ${SITE.city} | ${SITE.name}`;
const DEFAULT_DESCRIPTION = `Website designer and custom software studio in ${SITE.city}: business websites, custom POS billing and management software (CRM, ERP), delivered in 1–2 weeks.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.founder }],
  creator: SITE.name,
  publisher: SITE.name,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: "/", languages: { "en-IN": "/", "x-default": "/" } },
  category: "technology",
  keywords: [
    "website designer in Chennai",
    "website design company Chennai",
    "custom POS software",
    "restaurant billing software",
    "retail billing software",
    "management software",
    "inventory management software",
    "CRM software",
    "ERP software for small business",
    "school management software",
    "clinic management software",
    "QR code menu",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // Search Console / Bing Webmaster verification: set these in Vercel's environment variables.
  verification: {
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
  },
  // Local "geo" signals for regional search
  other: {
    "geo.region": GEO.region,
    "geo.placename": GEO.placename,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F2",
  width: "device-width",
  initialScale: 1,
};

const organizationLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: absoluteUrl("/logo.png"),
      image: absoluteUrl("/opengraph-image"),
      description: DEFAULT_DESCRIPTION,
      slogan: "Software that runs your business. Websites that grow it.",
      ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
      telephone: CONTACT.phoneE164,
      email: CONTACT.email,
      founder: { "@id": `${SITE.url}/#founder`, "@type": "Person", name: SITE.founder },
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        addressCountry: SITE.countryCode,
      },
      areaServed: [
        { "@type": "City", name: SITE.city },
        { "@type": "State", name: SITE.region },
        { "@type": "Country", name: SITE.country },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT.phoneE164,
        email: CONTACT.email,
        contactType: "sales",
        areaServed: SITE.countryCode,
        availableLanguage: ["English"],
      },
      knowsAbout: [
        "Website design",
        "Web development",
        "Point of sale software",
        "Billing software",
        "Inventory management software",
        "CRM software",
        "ERP software",
        "QR code digital menus",
        ...INDUSTRY_PAGES.map((i) => i.name),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: SERVICES.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.name,
            url: absoluteUrl(`/services/${s.slug}`),
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={organizationLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <div
          data-scroll-progress
          aria-hidden="true"
          className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-accent"
        />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <SmoothScroll />
        <ScrollEffects />
      </body>
    </html>
  );
}
