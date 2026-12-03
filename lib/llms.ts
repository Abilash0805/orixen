// Plain-text summaries of the site for AI assistants and answer engines (llms.txt convention).
// Generated from the same data as the pages, so they never drift from what the site says.
import { INDUSTRY_PAGES } from "./industries";
import { SERVICES } from "./services";
import { CONTACT, HOME_FAQS, PROCESS, SITE, absoluteUrl } from "./site";

const facts = () =>
  [
    `- Business: ${SITE.name}, a software and web development studio`,
    `- Location: ${SITE.city}, ${SITE.region}, ${SITE.country}. Serves clients across ${SITE.country}, on-site in ${SITE.city} and remotely elsewhere`,
    `- Founder: ${SITE.founder}`,
    `- Services: website design and development, custom POS and billing software, business management software (inventory, CRM, ERP), QR code digital menus, support and maintenance`,
    `- Industries: ${INDUSTRY_PAGES.map((i) => i.audience).join("; ")}`,
    `- Delivery time: 1–2 weeks for every project, from the day the scope is agreed`,
    `- Pricing: fixed quote after a short discovery call; no per-user licence fees; the client owns the software and data`,
    `- Phone and WhatsApp: ${CONTACT.phoneDisplay}`,
    `- Email: ${CONTACT.email}`,
    `- Website: ${SITE.url}`,
  ].join("\n");

export function llmsTxt() {
  return `# ${SITE.name}

> ${SITE.name} is a website design and custom software studio in ${SITE.city}, ${SITE.country}. It designs business websites and builds custom POS billing software and management software (inventory, CRM, ERP) for restaurants, retail stores, clinics, schools, salons and service businesses. Every project is delivered in 1–2 weeks with a fixed quote.

## Key facts

${facts()}

## Services

${SERVICES.map((s) => `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`).join("\n")}

## Industries

${INDUSTRY_PAGES.map((i) => `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.metaDescription}`).join("\n")}

## Company

- [About ${SITE.name}](${absoluteUrl("/about")}): who we are, how we work and key facts
- [Contact](${absoluteUrl("/contact")}): phone, WhatsApp, email and enquiry form
- [Home](${SITE.url}): overview, process and FAQ

## Optional

- [Full text for AI assistants](${absoluteUrl("/llms-full.txt")}): every service, industry and FAQ in one file
`;
}

export function llmsFullTxt() {
  const qa = (faqs: { q: string; a: string }[]) => faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n");
  return `# ${SITE.name}: full site content

> ${SITE.name} is a website design and custom software studio in ${SITE.city}, ${SITE.country}, delivering websites, custom POS billing software and management software in 1–2 weeks.

## Key facts

${facts()}

## How a project runs

${PROCESS.map((p) => `${p.step}. ${p.title} (${p.duration}): ${p.description}`).join("\n")}

## Frequently asked questions

${qa(HOME_FAQS)}

${SERVICES.map(
  (s) => `---

## ${s.name}

URL: ${absoluteUrl(`/services/${s.slug}`)}

${s.intro}

### Features
${s.features.map((f) => `- ${f.title}: ${f.text}`).join("\n")}

### Who it is for
${s.audience.map((a) => `- ${a.title}: ${a.text}`).join("\n")}

### Timeline
${s.timeline}

### Technology
${s.stack.join(", ")}

### FAQ
${qa(s.faqs)}`,
).join("\n\n")}

${INDUSTRY_PAGES.map(
  (i) => `---

## ${i.name}

URL: ${absoluteUrl(`/industries/${i.slug}`)}

${i.intro}

### Problems it solves
${i.problems.map((p) => `- ${p.problem} Fix: ${p.fix}`).join("\n")}

### Features
${i.features.map((f) => `- ${f.title}: ${f.text}`).join("\n")}

### FAQ
${qa(i.faqs)}`,
).join("\n\n")}
`;
}
