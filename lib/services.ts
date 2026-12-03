export type ServiceSlug =
  | "website-design"
  | "custom-pos-software"
  | "management-software"
  | "digital-menu-cards";

export type Service = {
  slug: ServiceSlug;
  /** Short name used in navigation and cards */
  name: string;
  /** <title> for the service page, written for search */
  metaTitle: string;
  metaDescription: string;
  /** Page H1 */
  h1: string;
  intro: string;
  /** One-line summary for cards on the home page */
  summary: string;
  highlights: string[];
  mockup: "browser" | "pos" | "dashboard" | "menu";
  features: { title: string; text: string }[];
  audience: { title: string; text: string }[];
  stack: string[];
  timeline: string;
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "website-design",
    name: "Website design and development",
    metaTitle: "Website Designer in Chennai | Business Website Design",
    metaDescription:
      "Professional website design and development for businesses in Chennai and across India. Fast, mobile-first, SEO-ready websites that bring in enquiries. Get a fixed quote.",
    h1: "Website design and development for businesses that want more enquiries",
    intro:
      "A website should answer three questions quickly: what you do, why someone should trust you, and how to reach you. We design and build fast, mobile-first websites around those questions, then set them up so Google can find them.",
    summary:
      "Business websites, landing pages and portfolios that load fast, read well on phones and are built to be found on Google.",
    highlights: ["Mobile-first design", "Built for search", "Easy to update"],
    mockup: "browser",
    features: [
      {
        title: "Custom design, not a template",
        text: "Layouts are designed for your business and your customers. We start with the content and the action you want visitors to take, then design around it.",
      },
      {
        title: "Mobile-first and fast",
        text: "Most of your visitors are on a phone. Pages are built to load quickly on mobile data and score well on Google's Core Web Vitals.",
      },
      {
        title: "Search engine optimisation",
        text: "Clean page structure, proper titles and descriptions, structured data, a sitemap and Google Search Console setup are part of every build.",
      },
      {
        title: "Enquiries that reach you",
        text: "Contact forms, click-to-call and WhatsApp buttons are wired up and tested so leads land in your inbox or phone, not in a spam folder.",
      },
      {
        title: "Content you can edit",
        text: "Update prices, photos, team members or blog posts yourself through a simple admin, or send changes to us and we handle them.",
      },
      {
        title: "Domain, hosting and email",
        text: "We help you register a domain, set up secure hosting with SSL and connect a professional business email address.",
      },
    ],
    audience: [
      { title: "Local businesses", text: "Clinics, restaurants, shops and service providers that need to show up when people nearby search." },
      { title: "Startups", text: "Product and launch pages that explain clearly what you do and collect sign-ups or demo requests." },
      { title: "Professionals", text: "Portfolio and personal sites for doctors, consultants, architects, photographers and creators." },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Headless CMS", "Vercel / cloud hosting", "Google Search Console", "Google Analytics"],
    timeline: "Most business websites go live in 2–4 weeks.",
    faqs: [
      {
        q: "How much does a business website cost?",
        a: "It depends on the number of pages, features such as booking or online payments, and whether you need content written. After a short call we send a fixed quote that lists every page and feature included.",
      },
      {
        q: "Will my website show up on Google?",
        a: "Every site we build is set up for search: fast loading, proper headings and titles, structured data, a sitemap and Search Console. Rankings also depend on your content, reviews and competition, so we explain what you can do after launch to keep improving.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes. We can add a simple content editor so you can change text, images and prices without touching code. If you prefer, send us the changes and we take care of them.",
      },
      {
        q: "Do you redesign existing websites?",
        a: "Yes. We review your current site, keep what works, and rebuild it with a better design and structure while preserving your existing search rankings with proper redirects.",
      },
    ],
  },
  {
    slug: "custom-pos-software",
    name: "Custom POS software",
    metaTitle: "Custom POS Software Development | Restaurant & Retail Billing",
    metaDescription:
      "Custom POS and billing software for restaurants, retail shops and supermarkets. GST invoices, KOT printing, barcode billing, inventory, offline mode and multi-outlet reports. Built in Chennai.",
    h1: "Custom POS software built around your counter, not the other way round",
    intro:
      "Off-the-shelf billing software makes every business work the same way. We build point-of-sale systems that follow your menu, your pricing rules and your workflow, with the reports you actually look at at the end of the day.",
    summary:
      "Billing and point-of-sale systems for restaurants, retail and supermarkets, with GST invoicing, printing, inventory and reports.",
    highlights: ["GST billing", "Works offline", "Multi-outlet reports"],
    mockup: "pos",
    features: [
      {
        title: "Fast billing",
        text: "Large touch-friendly buttons, item search, barcode scanning and keyboard shortcuts so a bill takes seconds even at rush hour.",
      },
      {
        title: "GST-ready invoices",
        text: "CGST, SGST and IGST calculated per item, HSN codes, B2B invoices with GSTIN, and exports your accountant can use for filing.",
      },
      {
        title: "KOT and receipt printing",
        text: "Kitchen order tickets sent to the right printer by section, and receipts on standard 58 mm and 80 mm thermal printers.",
      },
      {
        title: "Split and mixed payments",
        text: "Cash, card and UPI in any combination, discounts and coupons with permissions, and a clean day-end cash reconciliation.",
      },
      {
        title: "Inventory linked to sales",
        text: "Stock reduces with every sale, recipes deduct raw materials, and low-stock alerts tell you what to reorder before you run out.",
      },
      {
        title: "Keeps billing when the internet drops",
        text: "The counter keeps working offline and syncs automatically when the connection returns, so a network outage never stops a sale.",
      },
      {
        title: "Multi-outlet and owner reports",
        text: "Sales by outlet, item, staff and hour, viewable from your phone. Compare branches and spot slow movers without opening a spreadsheet.",
      },
      {
        title: "Roles and audit trail",
        text: "Cashier, manager and owner access levels. Every void, discount and price change is logged with who did it and when.",
      },
    ],
    audience: [
      { title: "Restaurants, cafés and cloud kitchens", text: "Dine-in tables, takeaway, delivery orders, KOT routing, modifiers and combo pricing." },
      { title: "Retail shops and supermarkets", text: "Barcode billing, weighing-scale items, batch and expiry tracking, purchase and supplier entries." },
      { title: "Multi-branch businesses", text: "Central menu and price control with branch-level stock, staff and reporting." },
    ],
    stack: ["Web app installable on Windows and Android", "Offline-first sync", "PostgreSQL", "Thermal printer (ESC/POS) support", "Barcode scanners and cash drawers", "Cloud backups"],
    timeline: "A focused single-outlet POS usually takes 4–6 weeks. Multi-outlet systems with inventory take longer and are scoped together with you.",
    faqs: [
      {
        q: "Why build a custom POS instead of buying one?",
        a: "A ready-made POS is fine if it fits. Businesses come to us when they are paying monthly for features they do not use, forcing staff into workarounds, or need reports and integrations their current software cannot give them. A custom POS is built once around your process and you are not locked into per-terminal subscriptions.",
      },
      {
        q: "What hardware does the POS work with?",
        a: "Standard Windows PCs, all-in-one touch terminals and Android tablets, along with common USB, Bluetooth and network thermal printers, barcode scanners and cash drawers. If you already have hardware, we check compatibility before we start.",
      },
      {
        q: "Does it work without internet?",
        a: "Yes. Billing continues offline and data syncs to the cloud automatically when the connection is back, so you never lose a sale or a record.",
      },
      {
        q: "Can you move data from our current billing software?",
        a: "In most cases, yes. We import your item master, prices, customers and opening stock from Excel or your current software's export, and check the totals with you before going live.",
      },
      {
        q: "Is the billing GST compliant?",
        a: "Invoices include GSTIN, HSN or SAC codes and tax breakups as required, and reports can be exported for your accountant. Specific requirements such as e-invoicing can be added based on your turnover and needs.",
      },
    ],
  },
  {
    slug: "management-software",
    name: "Management software",
    metaTitle: "Custom Management Software | Inventory, CRM & ERP Development",
    metaDescription:
      "Custom business management software: inventory management, CRM, ERP, school, clinic and hotel management systems. Replace spreadsheets with one system built for your workflow.",
    h1: "Management software that replaces the spreadsheets and the guesswork",
    intro:
      "When a business grows, information ends up scattered across Excel files, notebooks and WhatsApp groups. We build management software that puts stock, customers, orders, staff and money in one place, with the right access for each person.",
    summary:
      "Inventory, CRM, ERP and industry systems for schools, clinics and hotels that replace scattered spreadsheets with one tool.",
    highlights: ["Inventory and CRM", "Role-based access", "Owner dashboards"],
    mockup: "dashboard",
    features: [
      {
        title: "Inventory management",
        text: "Stock across godowns and branches, purchase orders, goods received, transfers, batch and expiry tracking, and reorder alerts.",
      },
      {
        title: "Customer and lead management (CRM)",
        text: "Every enquiry, call and follow-up in one list. See where each lead stands and who is responsible for the next step.",
      },
      {
        title: "Orders, quotations and invoicing",
        text: "Create quotations, convert them to orders and invoices, track payments received and send reminders for dues.",
      },
      {
        title: "Staff, attendance and payroll",
        text: "Attendance, leave, shifts and salary calculation with the allowances and deductions your business uses.",
      },
      {
        title: "Dashboards and reports",
        text: "The numbers you check every morning on one screen: sales, collections, stock value, pending tasks. Export anything to Excel or PDF.",
      },
      {
        title: "Access control and history",
        text: "Each person sees only what they need. Changes are logged so you always know who updated what.",
      },
      {
        title: "Integrations",
        text: "Connect with your POS, website, payment gateway, Tally exports, SMS or WhatsApp notifications and email.",
      },
      {
        title: "Works on desktop and mobile",
        text: "Browser-based, so it runs on office computers and phones without installing anything. Data is backed up daily.",
      },
    ],
    audience: [
      { title: "School and institute management", text: "Admissions, fees and receipts, attendance, exams and report cards, timetables and parent updates." },
      { title: "Clinic and hospital management", text: "Appointments, patient history, prescriptions, billing and pharmacy stock." },
      { title: "Hotel and property management", text: "Room bookings, check-in and check-out, housekeeping status, billing and occupancy reports." },
      { title: "Distribution and manufacturing", text: "Raw material to finished goods, production batches, dispatch, dealers and outstanding payments." },
    ],
    stack: ["Next.js and React", "Node.js APIs", "PostgreSQL", "Role-based authentication", "Cloud hosting with daily backups", "Excel and PDF exports"],
    timeline: "A first version with the core modules is usually ready in 6–10 weeks. More modules can be added in phases after launch.",
    faqs: [
      {
        q: "What kind of management software can you build?",
        a: "Inventory and warehouse systems, CRM and sales tracking, ERP-style systems that combine purchase, sales, stock and accounts, and industry systems for schools, clinics, hotels and service businesses. If your team runs it on spreadsheets today, it can usually become software.",
      },
      {
        q: "Can we start small and add modules later?",
        a: "Yes, and we recommend it. We build the module that saves you the most time first, get your team using it, and add the next one based on real feedback.",
      },
      {
        q: "Where is our data stored and who owns it?",
        a: "Your data is stored on secure cloud servers with daily backups, or on your own server if you prefer. It belongs to you, and you can export it at any time.",
      },
      {
        q: "Can it connect to Tally or our existing tools?",
        a: "We can export data in formats Tally and other accounting tools accept, and connect with payment gateways, SMS and WhatsApp providers, email and your website. Specific integrations are confirmed during scoping.",
      },
    ],
  },
  {
    slug: "digital-menu-cards",
    name: "QR digital menu cards",
    metaTitle: "QR Code Digital Menu Cards for Restaurants & Cafés",
    metaDescription:
      "QR code digital menu cards for restaurants, cafés and hotels. Branded, fast on any phone, update prices instantly with no reprinting. Can connect to your POS for table ordering.",
    h1: "QR digital menu cards your guests can open in a second",
    intro:
      "Guests scan a QR code at the table and see your menu in your brand, with photos, veg and non-veg markers and current prices. When a price changes, you update it once and every table sees it immediately.",
    summary:
      "Branded QR menus for restaurants and cafés that load instantly, update in seconds and can link to your POS for table ordering.",
    highlights: ["No app to install", "Instant price updates", "POS-ready"],
    mockup: "menu",
    features: [
      {
        title: "Your brand, not a generic template",
        text: "Colours, fonts, logo and photography that match your restaurant, designed to be easy to read in low light.",
      },
      {
        title: "Opens instantly",
        text: "No app download. The menu is a lightweight web page that loads quickly even on a weak mobile signal.",
      },
      {
        title: "Update prices in seconds",
        text: "Change prices, mark items sold out or add today's specials from your phone. No reprinting, no stickers over old prices.",
      },
      {
        title: "Food markers and filters",
        text: "Veg, non-veg and egg markers, spice level, allergens and filters so guests find what they want quickly.",
      },
      {
        title: "Table ordering (optional)",
        text: "Let guests place orders from the table that go straight to your POS and kitchen, linked to the right table number.",
      },
      {
        title: "Printed QR stands",
        text: "We design table tents and stickers with your QR code that match your interiors and are ready to print.",
      },
    ],
    audience: [
      { title: "Restaurants and cafés", text: "Dine-in menus with categories, photos and daily specials." },
      { title: "Hotels and resorts", text: "Room-service and in-room dining menus in multiple languages." },
      { title: "Food courts and cloud kitchens", text: "Multiple brands or counters under one QR code." },
    ],
    stack: ["Mobile-first web app", "Simple admin panel", "Optional POS integration", "Multi-language support", "Print-ready QR designs"],
    timeline: "A digital menu is usually ready within a week once we have your menu and photos.",
    faqs: [
      {
        q: "Do customers need to install an app?",
        a: "No. Scanning the QR code with any phone camera opens the menu in the browser.",
      },
      {
        q: "Can we change prices ourselves?",
        a: "Yes. You get a simple admin panel to change prices, add items, upload photos and mark items as unavailable. Changes appear immediately.",
      },
      {
        q: "Can the menu take orders?",
        a: "It can. Table ordering can be added so orders go directly to your kitchen and POS. If you use our custom POS, the menu and billing share the same item list.",
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** "Custom POS software" -> "custom POS software", but keeps acronyms like "QR" intact. */
export const lowerName = (name: string) =>
  /^[A-Z]{2}/.test(name) ? name : name.charAt(0).toLowerCase() + name.slice(1);
