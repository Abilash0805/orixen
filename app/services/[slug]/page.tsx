import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactSection from "@/components/ContactSection";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, Check } from "@/components/Icons";
import { ServiceMockup } from "@/components/mockups";
import { SERVICES, getService, lowerName } from "@/lib/services";
import { PROCESS, SITE, absoluteUrl } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const path = `/services/${service.slug}`;
  return {
    title: { absolute: `${service.metaTitle} | ${SITE.name}` },
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: service.metaTitle,
      description: service.metaDescription,
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = absoluteUrl(`/services/${service.slug}`);
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        url,
        provider: { "@id": `${SITE.url}/#organization` },
        areaServed: [
          { "@type": "City", name: SITE.city },
          { "@type": "Country", name: SITE.country },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.name} features`,
          itemListElement: service.features.map((f) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: f.title, description: f.text },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE.url}/#services` },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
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
                <Link href="/#services" className="hover:text-ink">Services</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">{service.name}</li>
            </ol>
          </nav>
        </div>
        <div className="container-site grid items-center gap-14 pb-16 pt-10 md:pb-24 md:pt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{service.name}</p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.06] tracking-tightest sm:text-5xl lg:text-[3.4rem]">
              {service.h1}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{service.intro}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {service.highlights.map((h) => (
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
                What&apos;s included
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-line bg-[#EFEDE7] p-3 sm:p-10">
              <ServiceMockup kind={service.mockup} />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" aria-labelledby="features-title" className="py-20 md:py-28">
        <div className="container-site">
          <div className="max-w-3xl">
            <p className="eyebrow">What&apos;s included</p>
            <h2 id="features-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.6rem] md:leading-[1.1]">
              What you get with {lowerName(service.name)} from {SITE.name}
            </h2>
          </div>
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((f) => (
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

      {/* Audience */}
      <section aria-labelledby="audience-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Who it&apos;s for</p>
            <h2 id="audience-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
              Built for businesses like yours
            </h2>
          </div>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {service.audience.map((a) => (
              <li key={a.title} data-reveal className="bg-white p-7">
                <h3 className="text-lg font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{a.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process + stack */}
      <section aria-labelledby="process-title" className="border-t border-line py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">How it works</p>
            <h2 id="process-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
              From first call to launch
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{service.timeline}</p>
            <ol className="mt-10 space-y-8">
              {PROCESS.map((p) => (
                <li key={p.step} data-reveal className="grid grid-cols-[3rem_1fr] gap-2">
                  <span className="font-mono text-sm leading-7 text-muted">{p.step}</span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{p.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-2xl border border-line bg-white p-7 lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold tracking-tight">Typical technology</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We choose tools that are widely used and well supported, so your system is easy to
                maintain for years.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {service.stack.map((t) => (
                  <li key={t} className="rounded-md bg-paper px-2.5 py-1.5 text-sm text-ink-soft">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
              Questions about {lowerName(service.name)}
            </h2>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <Faq items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="border-t border-line py-16 md:py-20">
        <div className="container-site">
          <h2 id="related-title" className="eyebrow">Other services</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} data-reveal>
                <Link
                  href={`/services/${o.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink/30"
                >
                  <span className="text-lg font-semibold tracking-tight">{o.name}</span>
                  <span className="mt-2 flex-1 leading-relaxed text-muted">{o.summary}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
                    Learn more <ArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection heading={`Talk to us about ${lowerName(service.name)}`} defaultService={service.name} />
    </>
  );
}
