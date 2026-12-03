import ContactForm from "./ContactForm";
import { CONTACT } from "@/lib/site";
import { Mail, Phone, WhatsApp } from "./Icons";

export default function ContactSection({
  heading = "Tell us what you need",
  defaultService,
}: {
  heading?: string;
  defaultService?: string;
}) {
  return (
    <section id="contact" className="border-t border-line py-20 md:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tightest md:text-[2.75rem] md:leading-[1.08]">
            {heading}
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            A few lines about your business and what you want to build is enough to start. We reply
            with questions, a suggested approach and a quote.
          </p>

          <ul className="mt-10 space-y-5">
            <li>
              <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-[#128C4B]">
                  <WhatsApp className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">WhatsApp, usually the quickest</span>
                  <span className="font-medium group-hover:text-accent-ink">{CONTACT.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phoneE164}`} className="group flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Call</span>
                  <span className="font-medium group-hover:text-accent-ink">{CONTACT.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={CONTACT.emailLink} className="group flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white">
                  <Mail className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Email, for detailed briefs</span>
                  <span className="break-all font-medium group-hover:text-accent-ink">{CONTACT.email}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <ContactForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
