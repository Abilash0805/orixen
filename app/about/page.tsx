import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, IndustryIcon } from "@/components/Icons";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { SERVICES } from "@/lib/services";
import { CONTACT, SITE, absoluteUrl } from "@/lib/site";
import { breadcrumbLd, orgRef, pageMetadata, webPageLd } from "@/lib/seo";

const TITLE = `About ${SITE.name} | Software & Web Studio in ${SITE.city}`;
const DESCRIPTION = `${SITE.name} is a software and web studio in ${SITE.city}, founded by ${SITE.founder}, building websites, custom POS and management software in 1–2 weeks.`;

export const metadata = pageMetadata({ path: "/about", title: TITLE, description: DESCRIPTION });

const FACTS: [string, string][] = [
  ["Company", SITE.name],
  ["What we do", "Website design, custom POS billing software, management software (inventory, CRM, ERP) and QR digital menus"],
  ["Founder", SITE.founder],
  ["Based in", `${SITE.city}, ${SITE.region}, ${SITE.country}`],
  ["Clients", `Businesses in ${SITE.city}, across ${SITE.region} and the rest of ${SITE.country}, served on-site or remotely`],
  ["Delivery time", "1–2 weeks from the day the scope is agreed"],
  ["Pricing", "Fixed quote before any work starts"],
  ["Contact", `${CONTACT.phoneDisplay} (call or WhatsApp) · ${CONTACT.email}`],
];

const PRINCIPLES = [
  {
    title: "Built around how you work",
    text: "We start by watching how your counter, kitchen, front desk or office actually runs. The software follows your process, not the other way round.",
  },
  {
    title: "Fast, fixed and clear",
    text: "You get a written scope, a delivery date and a fixed quote before we build anything. Projects go live in one to two weeks.",
  },
  {
    title: "You own what we build",
    text: "The software, the code and your data belong to you. No per-user licences and no lock-in.",
  },
  {
    title: "Honest advice",
    text: "If a ready-made product fits your business better than custom software, we say so on the first call.",
  },
];

export default function AboutPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      webPageLd({ path: "/about", name: TITLE, description: DESCRIPTION, type: "AboutPage" }),
      {
        "@type": "Person",
        "@id": `${SITE.url}/#founder`,
        name: SITE.founder,
        jobTitle: "Founder",
        worksFor: orgRef,
        url: absoluteUrl("/about"),
        homeLocation: { "@type": "City", name: SITE.city },
        knowsAbout: ["Web design", "Web development", "POS software", "Business management software"],
      },
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={ld} />

      <section className="border-b border-line">
        <div className="container-site pt-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">About</li>
            </ol>
          </nav>
        </div>
        <div className="container-site pb-16 pt-10 md:pb-24 md:pt-14">
          <p className="eyebrow">About us</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tightest sm:text-5xl lg:text-[3.6rem]">
            A small studio in {SITE.city} that builds the software businesses run on
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
            {SITE.name} is a software and web development studio in {SITE.city}, {SITE.country},
            founded by {SITE.founder}. We design websites and build custom POS billing systems and
            management software for restaurants, retail stores, clinics, schools, salons and service
            businesses. Every project is scoped with a fixed quote and delivered in one to two weeks.
          </p>
        </div>
      </section>

      {/* Key facts: plain, quotable answers about the business */}
      <section aria-labelledby="facts-title" className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">At a glance</p>
            <h2 id="facts-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
              {SITE.name} in brief
            </h2>
          </div>
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white lg:col-span-8">
            {FACTS.map(([k, v]) => (
              <div key={k} className="grid gap-1 px-6 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="font-medium leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site">
          <p className="eyebrow">How we work</p>
          <h2 id="principles-title" className="mt-4 max-w-3xl text-3xl font-semibold tracking-tightest md:text-[2.6rem] md:leading-[1.1]">
            What you can expect from us
          </h2>
          <ul className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <li key={p.title} data-reveal className="border-t border-line pt-6">
                <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="build-title" className="border-t border-line py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="build-title" className="eyebrow">Services</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 py-4 font-medium">
                    {s.name}
                    <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">Industries</h2>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {INDUSTRY_PAGES.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="group flex items-center justify-between gap-4 py-4 font-medium">
                    <span className="flex items-center gap-3">
                      <IndustryIcon name={i.icon} className="h-5 w-5 text-accent" />
                      {i.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-night py-20 text-white md:py-24">
        <div className="container-site flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tightest md:text-[2.4rem] md:leading-[1.1]">
            Have a project in mind? Tell us about it.
          </h2>
          <Link href="/contact" className="btn bg-white text-ink hover:bg-white/90">
            Contact us <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
