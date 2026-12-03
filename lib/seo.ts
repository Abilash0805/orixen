import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

/** Consistent per-page metadata: absolute title, description, canonical, en-IN alternate, OG and Twitter. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: { "en-IN": path, "x-default": path } },
    openGraph: { type: "website", url: path, title, description, siteName: SITE.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const orgRef = { "@id": `${SITE.url}/#organization` };
export const websiteRef = { "@id": `${SITE.url}/#website` };

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function webPageLd({
  path,
  name,
  description,
  type = "WebPage",
  about,
}: {
  path: string;
  name: string;
  description: string;
  type?: string;
  about?: Record<string, unknown>;
}) {
  const url = absoluteUrl(path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: websiteRef,
    about: about ?? orgRef,
    publisher: orgRef,
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(`${path === "/" ? "" : path}/opengraph-image`) },
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
