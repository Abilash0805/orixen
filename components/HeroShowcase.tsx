"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import BrowserMockup from "./mockups/BrowserMockup";
import DashboardMockup from "./mockups/DashboardMockup";
import MenuMockup from "./mockups/MenuMockup";
import { ArrowRight } from "./Icons";

/* ------------------------------------------------------------------ */
/* Live POS demo                                                       */
/* ------------------------------------------------------------------ */

const MENU: Record<string, [string, number][]> = {
  "South Indian": [
    ["Masala Dosa", 90],
    ["Ghee Roast", 130],
    ["Idli (2 pcs)", 50],
    ["Ven Pongal", 80],
    ["Medu Vada", 45],
    ["Mini Tiffin", 150],
  ],
  "North Indian": [
    ["Paneer Butter Masala", 220],
    ["Veg Biryani", 180],
    ["Chana Masala", 160],
    ["Dal Tadka", 150],
    ["Butter Naan", 45],
    ["Jeera Rice", 120],
  ],
  Beverages: [
    ["Filter Coffee", 40],
    ["Masala Chai", 30],
    ["Fresh Lime Soda", 60],
    ["Mango Lassi", 90],
    ["Badam Milk", 70],
    ["Buttermilk", 35],
  ],
};
const CATEGORIES = Object.keys(MENU);
const PRICE: Record<string, number> = Object.fromEntries(Object.values(MENU).flat());

type Order = { name: string; qty: number }[];

const START: Order = [
  { name: "Masala Dosa", qty: 2 },
  { name: "Filter Coffee", qty: 2 },
];

// What the demo "cashier" taps when nobody is touching the screen.
const SCRIPT: [string, string][] = [
  ["North Indian", "Paneer Butter Masala"],
  ["North Indian", "Butter Naan"],
  ["North Indian", "Butter Naan"],
  ["North Indian", "Butter Naan"],
  ["Beverages", "Mango Lassi"],
];

const money = (n: number) =>
  n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function totals(order: Order) {
  const subtotal = order.reduce((s, l) => s + l.qty * PRICE[l.name], 0);
  const half = Math.round(subtotal * 0.025 * 100) / 100;
  const gross = subtotal + half * 2;
  const total = Math.round(gross);
  return { subtotal, half, total, roundOff: total - gross, items: order.reduce((s, l) => s + l.qty, 0) };
}

function LivePos() {
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [order, setOrder] = useState<Order>(START);
  const [flash, setFlash] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [orderNo, setOrderNo] = useState(1048);
  const touched = useRef(false);
  const step = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  const add = useCallback((name: string) => {
    setOrder((o) => {
      const found = o.find((l) => l.name === name);
      return found ? o.map((l) => (l.name === name ? { ...l, qty: l.qty + 1 } : l)) : [...o, { name, qty: 1 }];
    });
    setFlash(name);
    window.setTimeout(() => setFlash((f) => (f === name ? null : f)), 380);
  }, []);

  const remove = (name: string) =>
    setOrder((o) => o.flatMap((l) => (l.name !== name ? [l] : l.qty > 1 ? [{ ...l, qty: l.qty - 1 }] : [])));

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 1800);
  };

  const { subtotal, half, total, roundOff, items } = totals(order);

  const pay = () => {
    if (!items) return notify("Add an item first");
    notify(`Paid ₹${money(total)} by UPI`);
    window.setTimeout(() => {
      setOrder([]);
      setOrderNo((n) => n + 1);
    }, 900);
  };

  // Autoplay until the visitor interacts; only while the demo is on screen.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (root.current) io.observe(root.current);

    const id = window.setInterval(() => {
      if (touched.current || !visible || document.hidden) return;
      const i = step.current++;
      if (i < SCRIPT.length) {
        const [cat, item] = SCRIPT[i];
        setCategory(cat);
        window.setTimeout(() => add(item), 350);
      } else if (i === SCRIPT.length + 1) {
        setToast("KOT sent to kitchen");
        window.setTimeout(() => setToast(null), 1800);
      } else if (i === SCRIPT.length + 4) {
        // start over so the demo keeps running for people who just watch
        step.current = 0;
        setOrder(START);
        setCategory(CATEGORIES[0]);
        setOrderNo((n) => n + 1);
      }
    }, 1300);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [add]);

  return (
    <div
      ref={root}
      onPointerDown={() => (touched.current = true)}
      onKeyDown={() => (touched.current = true)}
      className="relative overflow-hidden rounded-2xl border border-night-line bg-night text-[12px] text-white/80 shadow-[0_40px_80px_-40px_rgba(14,16,20,0.7)]"
    >
      <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5">
        <span className="font-medium text-white">Counter 1 · Dine-in</span>
        <span className="flex items-center gap-1.5 text-white/50">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Synced
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_15rem] md:grid-cols-[9rem_1fr_16rem]">
        {/* categories */}
        <div className="flex gap-1 overflow-x-auto border-b border-night-line p-2.5 md:block md:space-y-1 md:border-b-0 md:border-r">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-md px-3 py-2 text-left transition-colors md:block md:w-full ${
                c === category ? "bg-accent text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* items */}
        <div className="flex flex-col gap-2.5 p-2.5">
          <div className="hidden items-center gap-2 rounded-md border border-night-line bg-night px-3 py-2 text-white/40 sm:flex">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
            Search item or scan barcode
          </div>
          <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-2 lg:grid-cols-3">
            {MENU[category].map(([name, price]) => (
              <button
                key={name}
                type="button"
                onClick={() => add(name)}
                className={`flex min-h-[4.75rem] flex-col justify-between rounded-lg border px-3 py-3 text-left transition-all duration-200 active:scale-[0.97] ${
                  flash === name
                    ? "scale-[0.97] border-accent bg-accent/20"
                    : "border-night-line bg-night-raised hover:border-white/25"
                }`}
              >
                <span className="block font-medium leading-snug text-white">{name}</span>
                <span className="mt-1 block text-white/50">₹{price}</span>
              </button>
            ))}
          </div>
          <div className="hidden items-center justify-between rounded-md border border-dashed border-night-line px-3 py-2 text-white/40 lg:flex">
            <span>Walk-in customer</span>
            <span>Add note · Discount</span>
          </div>
        </div>

        {/* ticket */}
        <div className="flex min-h-[18rem] flex-col border-t border-night-line bg-night-raised sm:border-l sm:border-t-0">
          <div className="flex items-baseline justify-between border-b border-night-line px-3.5 py-2.5">
            <span className="font-medium text-white">Table 7</span>
            <span className="text-white/45">Order #{orderNo}</span>
          </div>
          <ul className="flex-1 space-y-1 overflow-hidden px-3.5 py-2.5">
            {order.length === 0 && <li className="py-6 text-center text-white/40">Tap an item to start a bill</li>}
            <AnimatePresence initial={false}>
            {order.map((l) => (
              <motion.li
                key={l.name}
                layout
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16, transition: { duration: 0.15 } }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="group flex items-center justify-between gap-2 py-0.5"
              >
                <button
                  type="button"
                  onClick={() => remove(l.name)}
                  aria-label={`Remove one ${l.name}`}
                  className="flex min-w-0 items-center gap-1.5 text-left"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-white/15 text-[10px] text-white/50 group-hover:border-white/40 group-hover:text-white">
                    −
                  </span>
                  <span className="truncate">{l.name}</span>
                  <span className="shrink-0 text-white/40">×{l.qty}</span>
                </button>
                <motion.span
                  key={l.qty}
                  initial={{ opacity: 0.3, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="tabular-nums"
                >
                  {money(l.qty * PRICE[l.name])}
                </motion.span>
              </motion.li>
            ))}
            </AnimatePresence>
          </ul>
          <dl className="space-y-1 border-t border-night-line px-3.5 py-2.5 text-white/55">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{money(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>CGST 2.5%</dt><dd className="tabular-nums">{money(half)}</dd></div>
            <div className="flex justify-between"><dt>SGST 2.5%</dt><dd className="tabular-nums">{money(half)}</dd></div>
            <div className="flex justify-between">
              <dt>Round off</dt>
              <dd className="tabular-nums">{roundOff >= 0 ? "+" : "−"}{money(Math.abs(roundOff))}</dd>
            </div>
            <div className="flex justify-between pt-1 text-[14px] font-semibold text-white">
              <dt>Total</dt>
              <motion.dd key={total} initial={{ scale: 1.12, color: "#8FB0FF" }} animate={{ scale: 1, color: "#FFFFFF" }} transition={{ duration: 0.35 }} className="origin-right tabular-nums">
                ₹{money(total)}
              </motion.dd>
            </div>
          </dl>
          <div className="grid grid-cols-3 gap-1.5 p-2.5 pt-0">
            <button type="button" onClick={() => notify(items ? "KOT sent to kitchen" : "Add an item first")} className="rounded-md border border-night-line py-2 hover:border-white/30">KOT</button>
            <button type="button" onClick={() => notify(items ? "Bill sent to printer" : "Add an item first")} className="rounded-md border border-night-line py-2 hover:border-white/30">Print</button>
            <button type="button" onClick={pay} className="rounded-md bg-accent py-2 font-medium text-white hover:bg-accent-ink">Pay</button>
          </div>
        </div>
      </div>

      <div role="status" aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <AnimatePresence>
          {toast && (
            <motion.span
              key={toast}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-medium text-ink shadow-lg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {toast}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tabbed showcase                                                     */
/* ------------------------------------------------------------------ */

const TABS = [
  { id: "pos", label: "POS billing", href: "/services/custom-pos-software", caption: "A working billing screen. Tap items, remove them, send a KOT or take payment." },
  { id: "web", label: "Websites", href: "/services/website-design", caption: "Business websites with booking, click-to-call and enquiries that reach your phone." },
  { id: "dash", label: "Management software", href: "/services/management-software", caption: "Stock, purchases, customers and reports in one place, across every branch." },
  { id: "menu", label: "QR menus", href: "/services/digital-menu-cards", caption: "Menus guests open by scanning the table QR. Change prices in seconds." },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function HeroShowcase() {
  const [tab, setTab] = useState<TabId>("pos");
  const reduce = useReducedMotion();
  const active = TABS.find((t) => t.id === tab)!;

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="What we build"
          className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-white p-1 shadow-sm"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls="showcase-panel"
              onClick={() => setTab(t.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                tab === t.id ? "text-white" : "text-ink-soft hover:text-ink"
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        id="showcase-panel"
        role="tabpanel"
        aria-labelledby={`tab-${tab}`}
        className="relative mt-6 rounded-[1.75rem] border border-line bg-white/60 p-2.5 shadow-[0_1px_0_rgba(17,19,24,0.04)] backdrop-blur sm:p-4"
      >
        {tab === "pos" && (
          <span className="absolute -top-3 left-6 z-10 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white shadow-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            Live demo · try it
          </span>
        )}
        <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduce ? undefined : { opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.16 } }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="md:min-h-[27rem]"
        >
          {tab === "pos" && <LivePos />}
          {tab === "web" && (
            <div className="mx-auto max-w-3xl py-2 sm:py-6"><BrowserMockup /></div>
          )}
          {tab === "dash" && (
            <div className="mx-auto max-w-3xl py-2 sm:py-6"><DashboardMockup /></div>
          )}
          {tab === "menu" && (
            <div className="py-2 sm:py-4"><MenuMockup /></div>
          )}
        </motion.div>
        </AnimatePresence>
      </div>

      <p className="mt-4 flex flex-col items-center gap-1 text-center text-sm text-muted sm:flex-row sm:justify-center sm:gap-3">
        <span>{active.caption}</span>
        <Link href={active.href} className="inline-flex items-center gap-1.5 font-medium text-accent-ink hover:gap-2.5 transition-all">
          Learn more <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </p>
    </div>
  );
}
