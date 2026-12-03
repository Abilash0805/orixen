import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, Check, IndustryIcon } from "@/components/Icons";
import { ServiceMockup } from "@/components/mockups";
import { INDUSTRY_PAGES, getIndustry } from "@/lib/industries";
import { getService, lowerName } from "@/lib/services";
import { SITE, absoluteUrl } from "@/lib/site";
import { breadcrumbLd, faqLd, orgRef, pageMetadata, webPageLd } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return INDUSTRY_PAGES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  return pageMetadata({
    path: `/industries/${industry.slug}`,
    title: `${industry.metaTitle} | ${SITE.name}`,
    description: industry.metaDescription,
  });
}

export default async function IndustryPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const path = `/industries/${industry.slug}`;
  const url = absoluteUrl(path);
  const services = industry.services.map(getService).filter((s) => !!s);
  const others = INDUSTRY_PAGES.filter((i) => i.slug !== industry.slug);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      webPageLd({ path, name: industry.metaTitle, description: industry.metaDescription, about: { "@id": `${url}#service` } }),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: industry.name,
        serviceType: industry.name,
        description: industry.intro,
        url,
        provider: orgRef,
        audience: { "@type": "BusinessAudience", name: industry.audience },
        areaServed: [
          { "@type": "City", name: SITE.city },
          { "@type": "State", name: SITE.region },
          { "@type": "Country", name: SITE.country },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${industry.name} features`,
          itemListElement: industry.features.map((f) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: f.title, description: f.text },
          })),
        },
      },
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Industries", path: "/#industries" },
        { name: industry.name, path },
      ]),
      faqLd(industry.faqs),
    ],
  };

  return (
    <>
      <JsonLd data={ld} />

      {/* Hero */}
      <section className="overflow-hidden border-b border-line">
        <div className="container-site pt-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#industries" className="hover:text-ink">Industries</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{industry.name}</li>
            </ol>
          </nav>
        </div>
        <div className="container-site grid items-center gap-14 pb-16 pt-10 md:pb-24 md:pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-wash text-accent-ink">
                <IndustryIcon name={industry.icon} className="h-4 w-4" />
              </span>
              {industry.name}
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tightest sm:text-5xl lg:text-[3.3rem]">
              {industry.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{industry.intro}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {industry.highlights.map((h) => (
                <li key={h} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm">
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="#contact" className="btn-primary">
                Get a quote <ArrowRight />
              </Link>
              <Link href="#features" className="btn-outline">
                See features
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-line bg-[#EFEDE7] p-3 sm:p-10">
              <ServiceMockup kind={industry.mockup} />
            </div>
          </div>
        </div>
      </section>

      {/* Problems → fixes */}
      <section aria-labelledby="problems-title" className="py-20 md:py-28">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">What changes</p>
            <h2 id="problems-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.6rem] md:leading-[1.1]">
              Common problems for {industry.audience}, and how the software fixes them
            </h2>
          </div>
          <ul className="mt-14 grid gap-5 lg:grid-cols-3">
            {industry.problems.map((p) => (
              <li key={p.problem} data-reveal className="flex flex-col rounded-2xl border border-line bg-white p-7">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">Today</p>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.problem}</p>
                <p className="mt-6 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-ink">With your system</p>
                <p className="mt-2 font-medium leading-relaxed">{p.fix}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Features */}
      <section id="features" aria-labelledby="features-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">Features</p>
            <h2 id="features-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.6rem] md:leading-[1.1]">
              What your {lowerName(industry.name)} can include
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Every system is built to order, so you get the modules you need and nothing you will
              pay for and never use.
            </p>
          </div>
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {industry.features.map((f) => (
              <li key={f.title} data-reveal className="border-t border-line pt-6">
                <h3 className="flex items-start gap-3 text-lg font-semibold tracking-tight">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {f.title}
                </h3>
                <p className="mt-2.5 pl-7 leading-relaxed text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Facts band: short, quotable answers */}
      <section aria-labelledby="facts-title" className="bg-night py-16 text-white md:py-20">
        <div className="container-site">
          <h2 id="facts-title" className="sr-only">Key facts</h2>
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Delivery", "1–2 weeks from agreed scope"],
              ["Pricing", "Fixed quote before work starts"],
              ["Ownership", "You own the software and data"],
              ["Based in", `${SITE.city}, serving all of ${SITE.country}`],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-night-line pt-5">
                <dt className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/50">{k}</dt>
                <dd className="mt-2 text-lg font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related services */}
      <section aria-labelledby="services-title" className="py-20 md:py-28">
        <div className="container-site">
          <p className="eyebrow">Related services</p>
          <h2 id="services-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
            What we build for {industry.audience}
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug} data-reveal>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink/30"
                >
                  <span className="text-lg font-semibold tracking-tight">{s.name}</span>
                  <span className="mt-2 flex-1 leading-relaxed text-muted">{s.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
                    Learn more <ArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
              Questions about {lowerName(industry.name)}
            </h2>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <Faq items={industry.faqs} />
          </div>
        </div>
      </section>

      {/* Other industries */}
      <section aria-labelledby="other-title" className="border-t border-line py-16 md:py-20">
        <div className="container-site">
          <h2 id="other-title" className="eyebrow">Other industries</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/industries/${o.slug}`}
                  className="flex h-full items-center gap-3 rounded-xl border border-line bg-white p-4 text-[0.95rem] font-medium transition-colors hover:border-ink/30"
                >
                  <IndustryIcon name={o.icon} className="h-5 w-5 shrink-0 text-accent" />
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection heading={`Talk to us about ${lowerName(industry.name)}`} defaultService={services[0]?.name} />
    </>
  );
}
