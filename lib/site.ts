// Single source of truth for business details used across pages, metadata and structured data.
// If anything here changes (domain, phone, city), change it once here.

export const SITE = {
  name: "Orixen Digital",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://orixendigital.vercel.app").replace(/\/$/, ""),
  tagline: "Websites, POS systems and management software",
  founder: "Abilash",
  city: "Chennai",
  region: "Tamil Nadu",
  country: "India",
  countryCode: "IN",
};

export const CONTACT = {
  phoneDisplay: "+91 97890 10266",
  phoneE164: "+919789010266",
  whatsappLink: "https://wa.me/919789010266",
  email: "abi.abilashv0805@gmail.com",
  emailLink: "mailto:abi.abilashv0805@gmail.com",
};

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;

export const PROCESS = [
  {
    step: "01",
    title: "Discovery call",
    duration: "1–3 days",
    description:
      "We look at how you work today: what you sell, who uses the system, which reports you need and what is slowing you down. You get a written scope, timeline and quote before anything is built.",
  },
  {
    step: "02",
    title: "Design",
    duration: "1–2 weeks",
    description:
      "Screens are designed and shared as a clickable preview. Your staff can try the flow on a real phone or counter screen and we adjust until it feels obvious.",
  },
  {
    step: "03",
    title: "Build and test",
    duration: "2–8 weeks",
    description:
      "We build in short cycles and share a working version every week. Your real menu, products or records are loaded in and tested before launch, not after.",
  },
  {
    step: "04",
    title: "Launch and support",
    duration: "Ongoing",
    description:
      "We set up hosting, devices and printers, train your team, and stay available for fixes and changes. Software that runs a business needs someone who picks up the phone.",
  },
];

export const INDUSTRIES = [
  {
    name: "Restaurants and cafés",
    builds: "Billing with KOT printing, table and takeaway orders, QR menus, daily sales and item-wise reports.",
  },
  {
    name: "Retail and supermarkets",
    builds: "Barcode billing, stock tracking by batch and expiry, purchase entries, supplier dues and multi-counter setups.",
  },
  {
    name: "Clinics and pharmacies",
    builds: "Appointment booking, patient records, prescription billing, medicine stock with expiry alerts.",
  },
  {
    name: "Schools and coaching centres",
    builds: "Admissions, fee collection and receipts, attendance, timetables and parent communication.",
  },
  {
    name: "Salons and studios",
    builds: "Bookings, staff schedules, service billing, memberships and customer history.",
  },
  {
    name: "Service businesses",
    builds: "Lead and customer tracking, quotations, job cards, invoicing and simple dashboards for the owner.",
  },
];

export const HOME_FAQS = [
  {
    q: "What does Orixen Digital do?",
    a: "We design and develop websites, custom POS (billing) systems and business management software such as inventory, CRM and ERP tools. We also set up QR digital menus for restaurants and provide ongoing support and maintenance for the software we build.",
  },
  {
    q: "Why choose custom software over a ready-made POS or ERP?",
    a: "Ready-made tools are a good fit when your process matches theirs. Custom software makes sense when you are paying for features you never use, working around missing ones, or running several tools that do not talk to each other. We will tell you honestly on the first call if an off-the-shelf product would serve you better.",
  },
  {
    q: "How much does a website or custom software cost?",
    a: "It depends on scope. A business website costs far less than a multi-outlet POS with inventory and reports. After a short discovery call we send a fixed quote that lists exactly what is included, so there are no surprises later.",
  },
  {
    q: "How long does a project take?",
    a: "A business website usually takes 2–4 weeks. A custom POS or management system typically takes 4–10 weeks depending on modules, devices and data migration. You get a timeline with the quote.",
  },
  {
    q: "Do you work with clients outside Chennai?",
    a: "Yes. Most of our work is done remotely with regular video calls and shared previews. For POS installations that need on-site setup, we arrange it with you in advance.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on. Every project includes a support period for fixes and small changes, and we offer maintenance plans for hosting, backups, updates and new features as your business grows.",
  },
];
