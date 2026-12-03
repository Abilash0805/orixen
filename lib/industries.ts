import type { ServiceSlug } from "./services";

export type IndustrySlug =
  | "restaurant-billing-software"
  | "retail-billing-software"
  | "clinic-management-software"
  | "school-management-software"
  | "salon-management-software"
  | "service-business-software";

export type Industry = {
  slug: IndustrySlug;
  /** Short label used in navigation, cards and breadcrumbs */
  name: string;
  /** Who it is for, in plain words ("restaurants and cafés") */
  audience: string;
  icon: "restaurant" | "retail" | "clinic" | "school" | "salon" | "service";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Answer-first opening paragraph: what it is, who builds it, where. Quoted by search and AI answers. */
  intro: string;
  highlights: string[];
  mockup: "browser" | "pos" | "dashboard" | "menu";
  problems: { problem: string; fix: string }[];
  features: { title: string; text: string }[];
  services: ServiceSlug[];
  faqs: { q: string; a: string }[];
};

export const INDUSTRY_PAGES: Industry[] = [
  {
    slug: "restaurant-billing-software",
    name: "Restaurant POS and billing software",
    audience: "restaurants, cafés, bakeries and cloud kitchens",
    icon: "restaurant",
    metaTitle: "Restaurant Billing Software & POS in Chennai | Custom Built",
    metaDescription:
      "Custom restaurant POS and billing software with KOT printing, table and takeaway orders, GST bills, QR menus and daily sales reports. Built in Chennai, delivered in 1–2 weeks.",
    h1: "Restaurant billing and POS software built around your kitchen",
    intro:
      "Orixen Digital builds custom restaurant billing software in Chennai for restaurants, cafés, bakeries and cloud kitchens. It handles dine-in, takeaway and delivery orders, prints KOTs to the kitchen and GST bills at the counter, and shows the owner item-wise sales for every outlet. Delivered in 1–2 weeks.",
    highlights: ["KOT printing", "Table, takeaway and delivery", "GST bills", "Multi-outlet reports"],
    mockup: "pos",
    problems: [
      {
        problem: "Orders shouted to the kitchen or written on paper get missed during the rush.",
        fix: "Every order prints a KOT at the right station, so the kitchen sees exactly what was ordered and for which table.",
      },
      {
        problem: "Ready-made POS apps charge per terminal every month and still miss how you work.",
        fix: "A system built for your menu, combos, tables and outlets, with no per-terminal fees.",
      },
      {
        problem: "End-of-day totals never match and you cannot see which items actually sell.",
        fix: "Shift closing, payment-wise totals and item-wise reports, on your phone, for every outlet.",
      },
    ],
    features: [
      { title: "Fast counter billing", text: "Large touch tiles, item search, modifiers and combos, so a bill takes seconds even at peak hours." },
      { title: "KOT and kitchen printing", text: "Orders route to the right printer or kitchen screen by section: tandoor, Chinese, beverages." },
      { title: "Tables, takeaway and delivery", text: "Table layout with running orders, split and merge bills, parcel charges and delivery orders in one place." },
      { title: "GST-ready bills", text: "CGST and SGST calculated per item, round-off, discounts and service charge, printed on 58 mm or 80 mm thermal printers." },
      { title: "Stock and recipes", text: "Optional recipe-level stock: selling a dish reduces the ingredients, with low-stock alerts." },
      { title: "Owner reports", text: "Daily sales, item-wise and category-wise reports, payment modes and staff-wise billing, for one outlet or many." },
    ],
    services: ["custom-pos-software", "digital-menu-cards", "website-design"],
    faqs: [
      {
        q: "Does the restaurant billing software work without internet?",
        a: "Yes. Billing and KOT printing keep working offline, and data syncs to the cloud when the connection returns, so a network drop never stops the counter.",
      },
      {
        q: "Which printers and devices does it support?",
        a: "Standard 58 mm and 80 mm thermal printers (USB, LAN or Bluetooth), cash drawers, Windows PCs, Android tablets and touch POS terminals. We can usually reuse the hardware you already have.",
      },
      {
        q: "Can it connect with Swiggy and Zomato orders?",
        a: "We can bring aggregator orders into the same order screen where the platform's integration allows it, or keep them as a separate order type with their own reports. We confirm what is possible for your account on the first call.",
      },
      {
        q: "How long does it take to set up a restaurant POS?",
        a: "Most restaurant POS systems are delivered in 1–2 weeks, including your menu, tax setup, printers and staff training.",
      },
    ],
  },
  {
    slug: "retail-billing-software",
    name: "Retail billing and inventory software",
    audience: "supermarkets, retail stores, wholesalers and distributors",
    icon: "retail",
    metaTitle: "Retail Billing Software with Inventory | Supermarket POS Chennai",
    metaDescription:
      "Custom retail billing and inventory software for supermarkets, shops and wholesalers: barcode billing, stock by batch and expiry, purchases, supplier dues and GST reports.",
    h1: "Retail billing and inventory software that keeps stock honest",
    intro:
      "Orixen Digital builds custom retail billing and inventory software for supermarkets, retail stores and wholesalers in Chennai and across India. It combines barcode billing, stock tracking by batch and expiry, purchase entries and supplier dues in one system, with GST reports ready for filing. Delivered in 1–2 weeks.",
    highlights: ["Barcode billing", "Batch and expiry", "Purchases and suppliers", "Multi-counter"],
    mockup: "dashboard",
    problems: [
      {
        problem: "Stock on the screen never matches the shelf, so you reorder too much or run out.",
        fix: "Every sale and purchase updates stock instantly, with reorder levels and expiry alerts.",
      },
      {
        problem: "Billing queues build up because items have to be searched by name.",
        fix: "Barcode scanning, weighing-scale labels and quick keys keep each counter moving.",
      },
      {
        problem: "Supplier dues and credit customers live in a notebook.",
        fix: "Purchase bills, supplier payments and customer credit are tracked with balances and reminders.",
      },
    ],
    features: [
      { title: "Barcode and scale billing", text: "Scan product barcodes, print your own labels, and read weighing-scale barcodes for loose items." },
      { title: "Stock by batch and expiry", text: "Track MRP, batch and expiry per item, with alerts before stock expires and FIFO suggestions." },
      { title: "Purchases and suppliers", text: "Purchase entries update stock and supplier balances; returns and payments are tracked against each bill." },
      { title: "Multiple counters and branches", text: "Several billing counters and stores share one product list and one view of stock." },
      { title: "Offers and loyalty", text: "Discounts, buy-x-get-y offers and customer loyalty points, applied automatically at billing." },
      { title: "GST and owner reports", text: "HSN-wise sales, GSTR-ready summaries, margins, fast and slow movers, and daily cash closing." },
    ],
    services: ["custom-pos-software", "management-software", "website-design"],
    faqs: [
      {
        q: "Can I import my existing product list?",
        a: "Yes. We import products, barcodes, prices and opening stock from Excel or your current software before launch, so billing starts on day one.",
      },
      {
        q: "Does it support GST filing?",
        a: "The software produces HSN-wise and rate-wise sales and purchase summaries in the format your accountant needs for GST returns. We can also export to Tally.",
      },
      {
        q: "Can I check sales and stock from my phone?",
        a: "Yes. Owners get a mobile-friendly dashboard with live sales, stock and dues for every counter and branch.",
      },
      {
        q: "How is this different from a ready-made billing app?",
        a: "It is built around your products, pricing rules and workflow, you own it, and there is no per-user monthly fee. If a ready-made app fits you better, we will tell you on the first call.",
      },
    ],
  },
  {
    slug: "clinic-management-software",
    name: "Clinic and pharmacy software",
    audience: "clinics, diagnostic centres and pharmacies",
    icon: "clinic",
    metaTitle: "Clinic Management Software & Pharmacy Billing | Chennai",
    metaDescription:
      "Custom clinic management software with appointment booking, patient records, prescriptions and billing, plus pharmacy stock with expiry alerts. Built in Chennai in 1–2 weeks.",
    h1: "Clinic management and pharmacy software that frees up the front desk",
    intro:
      "Orixen Digital builds custom clinic management software for clinics, diagnostic centres and pharmacies in Chennai and across India. It covers online appointment booking, patient records and visit history, prescriptions, consultation and pharmacy billing, and medicine stock with expiry alerts. Delivered in 1–2 weeks.",
    highlights: ["Online appointments", "Patient records", "Prescriptions", "Pharmacy stock"],
    mockup: "dashboard",
    problems: [
      {
        problem: "Phones ring all day for appointments and the waiting area is always full.",
        fix: "Patients book slots online or on WhatsApp, and get reminders, so the day runs to schedule.",
      },
      {
        problem: "Old prescriptions and reports are lost in paper files.",
        fix: "Each patient has a history of visits, prescriptions and reports, found in seconds.",
      },
      {
        problem: "Medicines expire on the shelf before anyone notices.",
        fix: "Pharmacy stock is tracked by batch and expiry, with alerts and reorder lists.",
      },
    ],
    features: [
      { title: "Appointment booking", text: "Online booking by doctor and time slot, walk-in tokens, and SMS or WhatsApp reminders." },
      { title: "Patient records", text: "Demographics, visit history, vitals, diagnoses and uploaded reports for every patient." },
      { title: "Digital prescriptions", text: "Templates and favourite medicines make prescriptions quick to write and clear to read, printed or shared digitally." },
      { title: "Consultation and lab billing", text: "Consultation fees, procedures and lab tests billed with receipts and payment modes." },
      { title: "Pharmacy billing and stock", text: "Medicine billing linked to prescriptions, with batch, expiry and supplier tracking." },
      { title: "Access by role", text: "Doctors, front desk and pharmacy staff see only what they need, with every change logged." },
    ],
    services: ["management-software", "custom-pos-software", "website-design"],
    faqs: [
      {
        q: "Is patient data kept secure?",
        a: "Data is stored on secure cloud infrastructure with encrypted connections, role-based access and regular backups. You own the data and can export it at any time.",
      },
      {
        q: "Can patients book appointments from our website?",
        a: "Yes. We can add a booking page to your website or Google Business Profile that shows real available slots and confirms on WhatsApp or SMS.",
      },
      {
        q: "Does it work for a single doctor as well as a multi-specialty clinic?",
        a: "Yes. A single-doctor clinic gets a simple, fast setup; larger clinics get multiple doctors, departments, lab and pharmacy modules.",
      },
      {
        q: "How long does clinic software take to build?",
        a: "Clinic management software is delivered in 1–2 weeks from the day the scope is agreed, with your doctors, fees and medicine list loaded in.",
      },
    ],
  },
  {
    slug: "school-management-software",
    name: "School management software",
    audience: "schools, colleges, tuition and coaching centres",
    icon: "school",
    metaTitle: "School Management Software & Fee Software | Chennai",
    metaDescription:
      "Custom school management software for schools and coaching centres: admissions, fee collection and receipts, attendance, timetables, exams and parent communication.",
    h1: "School management software for fees, attendance and parents in one place",
    intro:
      "Orixen Digital builds custom school management software for schools, colleges, tuition and coaching centres in Chennai and across India. It manages admissions, fee collection with receipts and dues, attendance, timetables, exam marks and parent communication, so the office spends less time on registers. Delivered in 1–2 weeks.",
    highlights: ["Fee collection", "Attendance", "Exams and report cards", "Parent updates"],
    mockup: "dashboard",
    problems: [
      {
        problem: "Fee dues are tracked in registers and reminders go out late, if at all.",
        fix: "Fee structures, instalments and dues are automatic, with receipts and reminders on WhatsApp or SMS.",
      },
      {
        problem: "Attendance and marks are entered twice: on paper and then in Excel.",
        fix: "Teachers mark attendance and enter marks once, on a phone or tablet; report cards generate themselves.",
      },
      {
        problem: "Parents call the office for every small update.",
        fix: "Parents get attendance, fee and exam updates directly, and the office gets fewer calls.",
      },
    ],
    features: [
      { title: "Admissions and student records", text: "Enquiries, applications and admissions with complete student profiles and documents." },
      { title: "Fee management", text: "Class-wise fee structures, concessions, instalments, online payment links, receipts and due reports." },
      { title: "Attendance", text: "Daily or period-wise attendance from a phone, with absence alerts to parents." },
      { title: "Timetables and exams", text: "Timetables, exam schedules, mark entry and printable report cards." },
      { title: "Parent communication", text: "Circulars, homework and announcements by WhatsApp, SMS or a parent login." },
      { title: "Coaching centre batches", text: "Batch scheduling, course fees and test results for tuition and coaching centres." },
    ],
    services: ["management-software", "website-design"],
    faqs: [
      {
        q: "Can parents pay school fees online?",
        a: "Yes. We integrate a payment gateway such as Razorpay so parents can pay by UPI, card or net banking, and receipts are generated automatically.",
      },
      {
        q: "Does it work for coaching and tuition centres?",
        a: "Yes. Coaching centres get batches, course-wise fees, test scores and attendance instead of classes and sections.",
      },
      {
        q: "Can teachers use it on their phones?",
        a: "Yes. The teacher screens are designed for phones, so attendance and marks can be entered from the classroom.",
      },
      {
        q: "How long does school software take?",
        a: "School management software is delivered in 1–2 weeks, with your classes, students and fee structure imported.",
      },
    ],
  },
  {
    slug: "salon-management-software",
    name: "Salon and spa software",
    audience: "salons, spas, studios and fitness centres",
    icon: "salon",
    metaTitle: "Salon Management Software with Booking & Billing | Chennai",
    metaDescription:
      "Custom salon and spa software with online booking, staff schedules, service billing, memberships, packages and customer history. Built in Chennai, delivered in 1–2 weeks.",
    h1: "Salon and spa software for bookings, billing and repeat customers",
    intro:
      "Orixen Digital builds custom salon management software for salons, spas, studios and fitness centres in Chennai and across India. It brings online booking, staff schedules and commissions, service and product billing, memberships and packages, and customer history into one simple system. Delivered in 1–2 weeks.",
    highlights: ["Online booking", "Staff schedules", "Memberships", "Customer history"],
    mockup: "browser",
    problems: [
      {
        problem: "Double bookings and no-shows waste your stylists' time.",
        fix: "Online booking by service and stylist, with reminders that cut no-shows.",
      },
      {
        problem: "Commission calculations take hours at the end of the month.",
        fix: "Every bill records who did the service, so commissions are calculated automatically.",
      },
      {
        problem: "Customers drift away and you do not know who has not come back.",
        fix: "Customer history and visit gaps drive birthday offers and come-back reminders.",
      },
    ],
    features: [
      { title: "Online booking", text: "Customers book a service, stylist and time from your website, Instagram or WhatsApp link." },
      { title: "Staff schedules and commissions", text: "Shifts, leave, service assignments and automatic commission reports." },
      { title: "Service and product billing", text: "Bill services and retail products together with GST, discounts and multiple payment modes." },
      { title: "Memberships and packages", text: "Prepaid packages, memberships and wallet balances tracked per customer." },
      { title: "Customer history", text: "Past services, preferences, notes and spend for every customer." },
      { title: "Offers and reminders", text: "Birthday offers, re-visit reminders and campaigns over WhatsApp or SMS." },
    ],
    services: ["management-software", "custom-pos-software", "website-design"],
    faqs: [
      {
        q: "Can customers book from Instagram or Google?",
        a: "Yes. The booking page has its own link that you can add to Instagram, your Google Business Profile and WhatsApp.",
      },
      {
        q: "Does it handle multiple branches?",
        a: "Yes. Branches share customers and memberships, while staff, stock and reports stay separate per branch.",
      },
      {
        q: "Can it track product stock as well as services?",
        a: "Yes. Retail products and consumables used in services can both be tracked, with low-stock alerts.",
      },
      {
        q: "How long does salon software take?",
        a: "Salon and spa software is delivered in 1–2 weeks, with your services, staff and prices set up.",
      },
    ],
  },
  {
    slug: "service-business-software",
    name: "CRM and software for service businesses",
    audience: "agencies, contractors, repair centres and other service businesses",
    icon: "service",
    metaTitle: "CRM, Quotation & Job Card Software for Service Businesses",
    metaDescription:
      "Custom CRM and management software for service businesses: lead tracking, quotations, job cards, invoicing, payments and owner dashboards. Built in Chennai in 1–2 weeks.",
    h1: "CRM and job management software for service businesses",
    intro:
      "Orixen Digital builds custom CRM and management software for service businesses such as agencies, contractors, repair centres and consultants in Chennai and across India. It tracks leads from enquiry to invoice, creates quotations and job cards, records payments and shows the owner a simple dashboard of work and cash flow. Delivered in 1–2 weeks.",
    highlights: ["Lead tracking", "Quotations", "Job cards", "Invoices and payments"],
    mockup: "dashboard",
    problems: [
      {
        problem: "Enquiries from calls, WhatsApp and your website are forgotten before anyone follows up.",
        fix: "Every lead lands in one list with an owner, a status and a follow-up date.",
      },
      {
        problem: "Quotes are typed from scratch and prices differ from person to person.",
        fix: "Quotation templates with your price list create consistent, professional quotes in minutes.",
      },
      {
        problem: "You only find out a job is delayed or unpaid when the customer complains.",
        fix: "Job cards, due dates and outstanding payments are visible to the owner at a glance.",
      },
    ],
    features: [
      { title: "Lead and customer tracking", text: "Capture enquiries from your website, calls and WhatsApp, assign them and set follow-ups." },
      { title: "Quotations", text: "Branded quotations from your price list, shared as PDF or link and converted to jobs in one click." },
      { title: "Job cards", text: "Assign jobs to staff or technicians, track status, notes, photos and customer sign-off." },
      { title: "Invoicing and payments", text: "GST invoices, payment links, part payments and outstanding reminders." },
      { title: "AMC and renewals", text: "Annual maintenance contracts and service renewals with automatic reminders." },
      { title: "Owner dashboard", text: "Leads, conversion, jobs in progress, revenue and dues, on one screen." },
    ],
    services: ["management-software", "website-design"],
    faqs: [
      {
        q: "Why not use a ready-made CRM?",
        a: "Ready-made CRMs suit standard sales teams. Service businesses often need quotations, job cards and AMCs in the same flow, which is where custom software saves time. We will say so if an off-the-shelf CRM fits you better.",
      },
      {
        q: "Can it capture leads from our website automatically?",
        a: "Yes. Website forms, WhatsApp click-to-chat and call logs can all create leads in the CRM.",
      },
      {
        q: "Can field staff use it on their phones?",
        a: "Yes. Technicians and field staff get a mobile view of their jobs, with status updates and photo uploads.",
      },
      {
        q: "How long does it take?",
        a: "CRM and job management software is delivered in 1–2 weeks from the day the scope is agreed.",
      },
    ],
  },
];

export const getIndustry = (slug: string) => INDUSTRY_PAGES.find((i) => i.slug === slug);
