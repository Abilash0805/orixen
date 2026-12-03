import Link from "next/link";
import Logo from "./Logo";
import { INDUSTRY_PAGES } from "@/lib/industries";
import { SERVICES } from "@/lib/services";
import { CONTACT, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-night text-white/70">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo inverted />
          <p className="mt-5 max-w-sm leading-relaxed">
            A software and web studio in {SITE.city}, {SITE.country}. We design websites and build
            custom POS and management software for growing businesses.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/45">Services</p>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#support" className="hover:text-white">
                Support and maintenance
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/45">Industries</p>
          <ul className="mt-4 space-y-2.5">
            {INDUSTRY_PAGES.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries/${i.slug}`} className="hover:text-white">
                  {i.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/45">Contact</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a href={`tel:${CONTACT.phoneE164}`} className="hover:text-white">
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
            <li>
              <a href={CONTACT.emailLink} className="break-all hover:text-white">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">About us</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">Contact page</Link>
            </li>
            <li className="pt-1 text-white/50">
              {SITE.city}, {SITE.region}, {SITE.country}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-night-line">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Website design · Custom POS · Management software</p>
        </div>
      </div>
    </footer>
  );
}
