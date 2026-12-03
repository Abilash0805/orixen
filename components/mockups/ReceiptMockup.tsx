const LINES = [
  { name: "Masala Dosa", qty: 2, rate: 90 },
  { name: "Filter Coffee", qty: 2, rate: 40 },
  { name: "Paneer Btr Masala", qty: 1, rate: 220 },
  { name: "Butter Naan", qty: 3, rate: 45 },
];
const subtotal = LINES.reduce((s, l) => s + l.qty * l.rate, 0);
const half = Math.round(subtotal * 0.025 * 100) / 100;
const total = Math.round(subtotal + half * 2);
const roundOff = total - (subtotal + half * 2);
const f = (n: number) => n.toFixed(2);

const zigzag =
  "linear-gradient(-45deg, transparent 6px, #fff 0), linear-gradient(45deg, transparent 6px, #fff 0)";

export default function ReceiptMockup() {
  return (
    <div
      role="img"
      aria-label="Example of a printed GST tax invoice from a thermal receipt printer"
      className="mx-auto w-full max-w-[18rem] drop-shadow-[0_24px_30px_rgba(17,19,24,0.18)]"
    >
      <div className="bg-white px-5 pb-4 pt-6 font-mono text-[10.5px] leading-[1.55] text-ink">
        <p className="text-center text-[12px] font-medium">TAX INVOICE</p>
        <p className="text-center text-muted">Counter 1 · Table 7 · #1048</p>
        <p className="text-center text-muted">GSTIN 33AAAAA0000A1Z5</p>
        <p className="my-2 border-t border-dashed border-ink/30" />
        <div className="flex justify-between text-muted">
          <span>Item</span>
          <span>Qty&nbsp;&nbsp;&nbsp;Amount</span>
        </div>
        {LINES.map((l) => (
          <div key={l.name} className="flex justify-between">
            <span className="truncate pr-2">{l.name}</span>
            <span className="whitespace-pre tabular-nums">
              {String(l.qty).padStart(2)}   {f(l.qty * l.rate).padStart(7)}
            </span>
          </div>
        ))}
        <p className="my-2 border-t border-dashed border-ink/30" />
        <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">{f(subtotal)}</span></div>
        <div className="flex justify-between"><span>CGST @2.5%</span><span className="tabular-nums">{f(half)}</span></div>
        <div className="flex justify-between"><span>SGST @2.5%</span><span className="tabular-nums">{f(half)}</span></div>
        <div className="flex justify-between"><span>Round off</span><span className="tabular-nums">{roundOff >= 0 ? "+" : "-"}{f(Math.abs(roundOff))}</span></div>
        <p className="my-2 border-t border-dashed border-ink/30" />
        <div className="flex justify-between text-[12px] font-medium"><span>TOTAL</span><span className="tabular-nums">₹{f(total)}</span></div>
        <div className="flex justify-between text-muted"><span>Paid · UPI</span><span className="tabular-nums">{f(total)}</span></div>
        <p className="mt-3 text-center text-muted">Thank you. Visit again.</p>
      </div>
      <div
        aria-hidden="true"
        className="h-3"
        style={{ background: zigzag, backgroundSize: "12px 12px", backgroundPosition: "left top", backgroundRepeat: "repeat-x", transform: "rotate(180deg)" }}
      />
    </div>
  );
}
