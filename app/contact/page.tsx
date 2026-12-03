import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import JsonLd from "@/components/JsonLd";
import { CONTACT, SITE } from "@/lib/site";
import { breadcrumbLd, pageMetadata, webPageLd } from "@/lib/seo";

const TITLE = `Contact ${SITE.name} | Website & Software Quote in ${SITE.city}`;
const DESCRIPTION = `Get a fixed quote for website design, custom POS or management software. Call or WhatsApp ${CONTACT.phoneDisplay}. Delivered in 1–2 weeks.`;

export const metadata = pageMetadata({ path: "/contact", title: TITLE, description: DESCRIPTION });

export default function ContactPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      webPageLd({ path: "/contact", name: TITLE, description: DESCRIPTION, type: "ContactPage" }),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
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
              <li aria-current="page" className="text-ink">Contact</li>
            </ol>
          </nav>
        </div>
        <div className="container-site pb-14 pt-10 md:pb-16 md:pt-14">
          <h1 className="max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tightest sm:text-5xl lg:text-[3.6rem]">
            Get a quote for your website or software
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
            Call or WhatsApp {CONTACT.phoneDisplay}, email {CONTACT.email}, or send the form below. We
            work with businesses in {SITE.city}, across {SITE.region} and anywhere in {SITE.country}.
            You get a written scope and a fixed quote, and most projects go live in 1–2 weeks.
          </p>
        </div>
      </section>
      <ContactSection heading="Tell us what you need" />
    </>
  );
}
