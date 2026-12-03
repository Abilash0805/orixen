const CATEGORIES = ["South Indian", "North Indian", "Breads", "Beverages", "Desserts"];

const ITEMS = [
  ["Masala Dosa", 90],
  ["Ghee Roast", 130],
  ["Idli (2 pcs)", 50],
  ["Ven Pongal", 80],
  ["Medu Vada", 45],
  ["Rava Dosa", 100],
  ["Onion Uttapam", 110],
  ["Mini Tiffin", 150],
] as const;

// Totals are calculated, not typed, so the example bill always adds up.
const ORDER = [
  { name: "Masala Dosa", qty: 2, price: 90 },
  { name: "Filter Coffee", qty: 2, price: 40 },
  { name: "Paneer Butter Masala", qty: 1, price: 220 },
  { name: "Butter Naan", qty: 3, price: 45 },
];
const subtotal = ORDER.reduce((sum, i) => sum + i.qty * i.price, 0);
const halfGst = Math.round(subtotal * 0.025 * 100) / 100;
const gross = subtotal + halfGst * 2;
const total = Math.round(gross);
const roundOff = total - gross;
const inr = (n: number) => n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function PosMockup() {
  return (
    <div
      role="img"
      aria-label="Example of a restaurant POS billing screen with menu items, a table order and a GST bill total"
      className="overflow-hidden rounded-2xl border border-night-line bg-night text-[11px] text-white/80 shadow-[0_30px_60px_-30px_rgba(14,16,20,0.6)]"
    >
      <div className="flex items-center justify-between border-b border-night-line px-4 py-2.5">
        <span className="font-medium text-white">Counter 1 · Dine-in</span>
        <span className="flex items-center gap-3 text-white/50">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Synced
          </span>
          <span className="hidden sm:inline">1:42 PM</span>
        </span>
      </div>

      <div className="grid grid-cols-[1fr_11.5rem] sm:grid-cols-[7rem_1fr_13rem]">
        <ul className="hidden space-y-1 border-r border-night-line p-2.5 sm:block">
          {CATEGORIES.map((c, i) => (
            <li
              key={c}
              className={`rounded-md px-2.5 py-2 ${i === 0 ? "bg-accent text-white" : "text-white/60"}`}
            >
              {c}
            </li>
          ))}
        </ul>

        <div className="p-2.5">
          <div className="mb-2.5 rounded-md border border-night-line bg-night-raised px-2.5 py-2 text-white/40">
            Search item or scan barcode
          </div>
          <div className="grid grid-cols-2 gap-2">
            {ITEMS.map(([name, price], i) => (
              <div
                key={name}
                className={`rounded-lg border px-2.5 py-2.5 ${
                  i === 0 ? "border-accent/70 bg-accent/10" : "border-night-line bg-night-raised"
                }`}
              >
                <p className="font-medium leading-snug text-white">{name}</p>
                <p className="mt-1 text-white/50">₹{price}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col border-l border-night-line bg-night-raised">
          <div className="border-b border-night-line px-3 py-2.5">
            <p className="font-medium text-white">Table 7</p>
            <p className="text-white/45">4 guests · Order #1048</p>
          </div>
          <ul className="flex-1 space-y-2 px-3 py-2.5">
            {ORDER.map((line) => (
              <li key={line.name} className="flex justify-between gap-2">
                <span className="truncate">
                  {line.name} <span className="text-white/40">×{line.qty}</span>
                </span>
                <span className="tabular-nums">{inr(line.qty * line.price)}</span>
              </li>
            ))}
          </ul>
          <dl className="space-y-1 border-t border-night-line px-3 py-2.5 text-white/55">
            <div className="flex justify-between"><dt>Subtotal</dt><dd className="tabular-nums">{inr(subtotal)}</dd></div>
            <div className="flex justify-between"><dt>CGST 2.5%</dt><dd className="tabular-nums">{inr(halfGst)}</dd></div>
            <div className="flex justify-between"><dt>SGST 2.5%</dt><dd className="tabular-nums">{inr(halfGst)}</dd></div>
            <div className="flex justify-between"><dt>Round off</dt><dd className="tabular-nums">{roundOff >= 0 ? "+" : "−"}{inr(Math.abs(roundOff))}</dd></div>
            <div className="flex justify-between pt-1 text-[13px] font-semibold text-white">
              <dt>Total</dt><dd className="tabular-nums">₹{inr(total)}</dd>
            </div>
          </dl>
          <div className="grid grid-cols-3 gap-1.5 p-2.5 pt-0">
            <span className="rounded-md border border-night-line py-2 text-center">KOT</span>
            <span className="rounded-md border border-night-line py-2 text-center">Print</span>
            <span className="rounded-md bg-accent py-2 text-center font-medium text-white">Pay</span>
          </div>
        </div>
      </div>
    </div>
  );
}
