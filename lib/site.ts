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

/**
 * Official profiles of the business: Google Business Profile, LinkedIn, Instagram, Facebook, Justdial,
 * Clutch and so on. Search engines and AI assistants use these (schema.org sameAs) to confirm the business
 * is real and to connect reviews to it. Add each URL here once the profile exists.
 */
export const SAME_AS: string[] = [];

/** City-level location for geo meta tags (no street address is published). */
export const GEO = { region: "IN-TN", placename: "Chennai, Tamil Nadu, India" };

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;

export const PROCESS = [
  {
    step: "01",
    title: "Discovery call",
    duration: "Day 1",
    description:
      "We look at how you work today: what you sell, who uses the system, which reports you need and what is slowing you down. You get a written scope, delivery date and quote before anything is built.",
  },
  {
    step: "02",
    title: "Design",
    duration: "Days 2–3",
    description:
      "Screens are designed and shared as a clickable preview within a couple of days. Your staff can try the flow on a real phone or counter screen and we adjust until it feels obvious.",
  },
  {
    step: "03",
    title: "Build and test",
    duration: "Days 4–10",
    description:
      "We build in short cycles and share working progress every couple of days. Your real menu, products or records are loaded in and tested before launch, not after.",
  },
  {
    step: "04",
    title: "Launch and support",
    duration: "Live in 1–2 weeks",
    description:
      "Your system goes live within two weeks of starting. We set up hosting, devices and printers, train your team, and stay available for fixes and changes.",
  },
];

export const INDUSTRIES = [
  {
    name: "Restaurants and cafés",
    icon: "restaurant",
    slug: "restaurant-billing-software",
    builds: "Billing with KOT printing, table and takeaway orders, QR menus, daily sales and item-wise reports.",
  },
  {
    name: "Retail and supermarkets",
    icon: "retail",
    slug: "retail-billing-software",
    builds: "Barcode billing, stock tracking by batch and expiry, purchase entries, supplier dues and multi-counter setups.",
  },
  {
    name: "Clinics and pharmacies",
    icon: "clinic",
    slug: "clinic-management-software",
    builds: "Appointment booking, patient records, prescription billing, medicine stock with expiry alerts.",
  },
  {
    name: "Schools and coaching centres",
    icon: "school",
    slug: "school-management-software",
    builds: "Admissions, fee collection and receipts, attendance, timetables and parent communication.",
  },
  {
    name: "Salons and studios",
    icon: "salon",
    slug: "salon-management-software",
    builds: "Bookings, staff schedules, service billing, memberships and customer history.",
  },
  {
    name: "Service businesses",
    icon: "service",
    slug: "service-business-software",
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
    a: "Every project, whether a website, a custom POS or management software, is delivered in 1–2 weeks from the day the scope is agreed. Simple websites and QR menus are often ready within a week. You get the exact delivery date with the quote.",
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
