import type { ComponentType } from "react";
import Link from "next/link";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ContactSection from "@/components/ContactSection";
import HeroShowcase from "@/components/HeroShowcase";
import StorySection from "@/components/StorySection";
import RotatingWord from "@/components/RotatingWord";
import Hero3D from "@/components/hero3d/Hero3D";
import { IndustryIcon } from "@/components/Icons";
import { ArrowRight, Check, WhatsApp } from "@/components/Icons";
import {
  BrowserMockup,
  DashboardMockup,
  MenuMockup,
  ReceiptMockup,
} from "@/components/mockups";
import { SERVICES, lowerName, type Service } from "@/lib/services";
import { CONTACT, HOME_FAQS, INDUSTRIES, PROCESS, SITE } from "@/lib/site";

const COMMITMENTS = [
  { title: "Fixed quote up front", text: "Scope, timeline and price agreed in writing before work starts." },
  { title: "Delivered in 1–2 weeks", text: "Working previews every couple of days and a live system within two weeks." },
  { title: "Built in-house", text: "The people you talk to are the people who design and write the code." },
  { title: "Support after launch", text: "Fixes, changes and help for your staff once the system is live." },
];

const FLOATERS = [
  // `pos` places each chip on phones and tablets (two of them), then outside the demo on wide screens
  { text: "UPI received · ₹1,280", dot: "bg-emerald-500", pos: "-bottom-5 right-2 xl:bottom-auto xl:-left-16 xl:right-auto xl:top-[22%]", delay: "0s" },
  { text: "New enquiry from website", dot: "bg-accent", pos: "-top-5 right-2 xl:-right-20 xl:top-[12%]", delay: "-2s" },
  { text: "Low stock · Sugar 1kg", dot: "bg-amber-500", pos: "hidden xl:flex xl:-left-10 xl:bottom-[18%]", delay: "-4s" },
  { text: "Daily report sent", dot: "bg-emerald-500", pos: "hidden xl:flex xl:-right-14 xl:bottom-[26%]", delay: "-1s" },
];

const TICKER = [
  { label: "Restaurants", icon: "restaurant" },
  { label: "Cafés and bakeries", icon: "restaurant" },
  { label: "Supermarkets", icon: "retail" },
  { label: "Retail stores", icon: "retail" },
  { label: "Clinics", icon: "clinic" },
  { label: "Pharmacies", icon: "clinic" },
  { label: "Schools", icon: "school" },
  { label: "Coaching centres", icon: "school" },
  { label: "Salons and spas", icon: "salon" },
  { label: "Service businesses", icon: "service" },
];

const COMPARISON: { label: string; custom: string; boxed: string }[] = [
  { label: "Fits how you work", custom: "Built around your process", boxed: "You adapt to the software" },
  { label: "Ongoing fees", custom: "Hosting and optional support", boxed: "Monthly fee per user or terminal" },
  { label: "Reports", custom: "The exact reports you need", boxed: "Fixed set of standard reports" },
  { label: "Integrations", custom: "Connected to your other tools", boxed: "Limited to what the vendor offers" },
  { label: "Time to start", custom: "1–2 weeks", boxed: "Same day" },
  { label: "Upfront cost", custom: "Higher", boxed: "Lower" },
];

const SUPPORT = [
  "Hosting, domains and SSL renewals",
  "Daily backups and security updates",
  "Bug fixes with a clear response time",
  "Small changes and new reports",
  "New modules as your business grows",
  "Training for new staff",
];

const SHOWCASE: Record<Service["slug"], ComponentType> = {
  "website-design": BrowserMockup,
  "custom-pos-software": ReceiptMockup,
  "management-software": DashboardMockup,
  "digital-menu-cards": MenuMockup,
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function SectionIntro({
  eyebrow,
  title,
  text,
  id,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  id?: string;
}) {
  return (
    <div className="max-w-3xl" data-reveal>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.75rem] md:leading-[1.08]">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd} />

      {/* Hero */}
      <section className="hero-bg relative overflow-hidden">
        <div className="container-site relative pb-20 pt-14 text-center md:pb-28 md:pt-20">
          <div className="flex flex-col lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-6 lg:text-left">
          <div className="contents lg:block">
          <p className="rise eyebrow order-1 inline-flex items-center self-center lg:self-auto gap-2 rounded-full border border-line bg-white/70 px-3.5 py-1.5 normal-case tracking-normal text-ink-soft [--d:0ms]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="sm:hidden">Websites · POS · Business software</span>
            <span className="hidden sm:inline">Website design · Custom POS · Management software · {SITE.city}</span>
          </p>
          <h1 className="order-2 mx-auto mt-7 max-w-5xl text-[2.7rem] font-semibold leading-[1.02] tracking-tightest sm:text-6xl lg:mx-0 lg:text-[3.6rem] xl:text-[4.25rem]">
            <span className="rise block [--d:80ms]">Software that runs</span>
            <span className="rise block [--d:130ms]">
              your <RotatingWord words={["business.", "restaurant.", "shop.", "clinic.", "school.", "salon.", "pharmacy."]} />
            </span>
            <span className="rise block text-accent [--d:180ms]">Websites that grow it.</span>
          </h1>
          <p className="rise order-4 mx-auto mt-2 max-w-2xl lg:mt-7 text-lg leading-relaxed text-muted md:text-xl lg:mx-0 lg:max-w-xl [--d:280ms]">
            {SITE.name} designs websites and builds custom POS billing and management software for
            restaurants, shops, clinics and schools. Built around how you actually work.
          </p>
          <div className="rise order-5 mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start [--d:380ms]">
            <Link href="#contact" className="btn-primary px-6 py-3.5">
              Discuss your project <ArrowRight />
            </Link>
            <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline px-6 py-3.5">
              <WhatsApp className="h-4 w-4 text-[#128C4B]" /> Chat on WhatsApp
            </a>
          </div>
          <ul className="rise order-6 mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted lg:justify-start [--d:460ms]">
            {["Delivered in 1–2 weeks", "Fixed quote before we start", "Support after launch"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-accent" /> {t}
              </li>
            ))}
          </ul>
          </div>
          <Hero3D className="order-3 -mx-4 h-[310px] sm:mx-0 sm:h-[420px] lg:order-none lg:mt-0 lg:h-[520px]" />
          </div>

          <div className="rise mx-auto mt-14 max-w-6xl text-left [--d:560ms] md:mt-16">
            <div data-tilt className="relative">
              <HeroShowcase />
              {/* floating activity, desktop only; CSS transform animation stays on the compositor */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
                {FLOATERS.map((c) => (
                  <span
                    key={c.text}
                    className={`floater absolute flex ${c.pos} items-center gap-2 whitespace-nowrap rounded-full border border-line bg-white px-3 py-1.5 text-[0.72rem] sm:px-3.5 sm:py-2 sm:text-[0.8rem] font-medium text-ink shadow-[0_12px_30px_-12px_rgba(17,19,24,0.35)]`}
                    style={{ animationDelay: c.delay }}
                  >
                    <span className={`h-2 w-2 rounded-full ${c.dot}`} />
                    {c.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* industries ticker */}
      <section aria-label="Industries we build for" className="overflow-hidden border-y border-line bg-white py-5">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-12 pr-12">
              {TICKER.map((t) => (
                <li key={t.label} className="flex items-center gap-3 whitespace-nowrap text-[1.05rem] font-medium text-ink-soft">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-wash text-accent-ink">
                    <IndustryIcon name={t.icon} className="h-[1.1rem] w-[1.1rem]" />
                  </span>
                  {t.label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      <StorySection />

      {/* Services */}
      <section id="services" aria-labelledby="services-title" className="py-20 md:py-28">
        <div className="container-site">
          <SectionIntro
            id="services-title"
            eyebrow="Services"
            title="What we build"
            text="Four kinds of work, often for the same client: a website that brings customers in, a POS that bills them, and management software that keeps the back office in order."
          />

          <div className="mt-16 space-y-20 md:space-y-28">
            {SERVICES.map((s, i) => {
              const Visual = SHOWCASE[s.slug];
              return (
                <article key={s.slug} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  <div data-reveal className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <p className="font-mono text-sm text-muted">0{i + 1}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-[2rem] md:leading-tight">
                      <Link href={`/services/${s.slug}`} className="hover:text-accent-ink">
                        {s.name}
                      </Link>
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted">{s.intro}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.features.slice(0, 4).map((f) => (
                        <li key={f.title} data-reveal className="flex gap-3">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                          <span>{f.title}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services/${s.slug}`}
                      className="mt-8 inline-flex items-center gap-2 font-medium text-accent-ink hover:gap-3 transition-all"
                    >
                      More about {lowerName(s.name)} <ArrowRight />
                    </Link>
                  </div>
                  <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div data-reveal className="overflow-hidden rounded-3xl border border-line bg-[#EFEDE7] p-3 sm:p-10">
                      <div data-parallax>
                        <Visual />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" aria-labelledby="industries-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site">
          <SectionIntro
            id="industries-title"
            eyebrow="Industries"
            title="Software for the businesses around you"
            text="Most of our work is for owner-run businesses that have outgrown notebooks, spreadsheets or generic apps. These are the systems we are asked for most often."
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind) => (
              <li key={ind.name} data-reveal className="bg-white">
                <Link href={`/industries/${ind.slug}`} className="group flex h-full flex-col p-7 transition-colors duration-200 hover:bg-paper">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-wash text-accent-ink transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
                    <IndustryIcon name={ind.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{ind.name}</h3>
                  <p className="mt-2.5 flex-1 leading-relaxed text-muted">{ind.builds}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-ink">
                    See {ind.name.split(" ")[0].toLowerCase()} software <ArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Custom vs off-the-shelf */}
      <section aria-labelledby="compare-title" className="border-t border-line py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionIntro
              id="compare-title"
              eyebrow="Before you decide"
              title="Custom software or an off-the-shelf app?"
              text="Ready-made POS and ERP apps are the right choice for many businesses. Custom software pays off when your process is specific, you run several outlets, or the monthly fees keep adding up. If a ready-made product suits you better, we will say so."
            />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <div data-reveal className="overflow-x-auto rounded-2xl border border-line bg-white">
              <table className="w-full text-left text-[0.92rem] sm:text-base">
                <thead>
                  <tr className="border-b border-line text-sm">
                    <th scope="col" className="w-1/3 px-3 py-4 sm:px-5 font-normal text-muted"><span className="sr-only">Factor</span></th>
                    <th scope="col" className="px-3 py-4 sm:px-5 font-semibold">Custom-built</th>
                    <th scope="col" className="px-3 py-4 sm:px-5 font-semibold">Off-the-shelf</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.label} className="border-b border-line last:border-0">
                      <th scope="row" className="px-3 py-4 sm:px-5 text-sm font-normal text-muted">{row.label}</th>
                      <td className="px-3 py-4 sm:px-5">{row.custom}</td>
                      <td className="px-3 py-4 sm:px-5 text-ink-soft">{row.boxed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section aria-label="How we work with you" className="border-t border-line bg-white">
        <ul className="container-site grid gap-x-10 gap-y-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {COMMITMENTS.map((c) => (
            <li key={c.title} data-reveal>
              <p className="font-medium">{c.title}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Process */}
      <section id="process" aria-labelledby="process-title" className="border-t border-line bg-white py-20 md:py-28">
        <div className="container-site">
          <SectionIntro
            id="process-title"
            eyebrow="Process"
            title="How a project runs"
            text="Four steps, two weeks at most, whether it is a five-page website or a POS for several outlets. You always know what is happening and what comes next."
          />
          <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {PROCESS.map((p) => (
              <li key={p.step} data-reveal className="relative border-t-2 border-line pt-6">
                <span data-draw aria-hidden="true" className="absolute -top-0.5 left-0 h-0.5 w-full origin-left bg-accent" />
                <span data-draw-dot aria-hidden="true" className="absolute -top-[7px] left-0 h-3 w-3 rounded-full border-2 border-white bg-accent shadow" />
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-sm text-muted">{p.step}</span>
                  <span className="rounded-full bg-accent-wash px-2.5 py-0.5 text-sm font-medium text-accent-ink">{p.duration}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Support */}
      <section id="support" aria-labelledby="support-title" className="bg-night py-20 text-white md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/50">Support and maintenance</p>
            <h2 id="support-title" className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.75rem] md:leading-[1.08]">
              Software your business depends on needs someone looking after it.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/65">
              After launch we keep your website or system running, backed up and up to date, and
              we are a message away when something needs to change.
            </p>
          </div>
          <ul className="grid gap-px self-center overflow-hidden rounded-2xl border border-night-line bg-night-line sm:grid-cols-2 lg:col-span-7">
            {SUPPORT.map((item) => (
              <li key={item} data-reveal className="flex gap-3 bg-night-raised px-6 py-5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#8FB0FF]" />
                <span className="text-white/85">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="py-20 md:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionIntro id="faq-title" eyebrow="FAQ" title="Common questions" />
            <p className="mt-5 leading-relaxed text-muted">
              Something else on your mind?{" "}
              <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="link">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8" data-reveal>
            <Faq items={HOME_FAQS} />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
