const ITEMS = [
  { name: "Ghee Podi Idli", note: "Four mini idlis, gunpowder, ghee", price: 110, veg: true, tag: "" },
  { name: "Masala Dosa", note: "Crisp dosa, potato masala, chutneys", price: 90, veg: true, tag: "Bestseller" },
  { name: "Egg Kothu Parotta", note: "Shredded parotta, egg, salna", price: 160, veg: false, tag: "" },
  { name: "Filter Coffee", note: "Served in a dabarah", price: 40, veg: true, tag: "Sold out" },
];

export default function MenuMockup() {
  return (
    <div
      role="img"
      aria-label="Example of a QR digital menu on a phone with categories, veg and non-veg markers and prices"
      className="mx-auto w-full max-w-[17rem] rounded-[2rem] border border-ink/10 bg-ink p-2 shadow-[0_30px_60px_-30px_rgba(17,19,24,0.55)]"
    >
      <div className="overflow-hidden rounded-[1.6rem] bg-[#FBF7F0] text-[11px] text-ink">
        <div className="px-4 pb-3 pt-5">
          <p className="text-[10px] uppercase tracking-wider text-[#9A5B2E]">Table 12</p>
          <p className="mt-1 text-[17px] font-semibold tracking-tight">Kaapi &amp; Tiffin</p>
          <div className="mt-3 flex gap-1.5">
            {["Breakfast", "Meals", "Drinks"].map((t, i) => (
              <span
                key={t}
                className={`rounded-full px-2.5 py-1 ${i === 0 ? "bg-[#3B2A1E] text-white" : "border border-[#E6DCCB] text-[#6B5A4A]"}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        <ul className="divide-y divide-[#EDE4D6] border-t border-[#EDE4D6]">
          {ITEMS.map((it) => (
            <li key={it.name} className={`flex gap-3 px-4 py-3 ${it.tag === "Sold out" ? "opacity-45" : ""}`}>
              <span
                className={`mt-0.5 flex h-3 w-3 shrink-0 items-center justify-center border ${it.veg ? "border-emerald-700" : "border-[#8B3A1A]"}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${it.veg ? "bg-emerald-700" : "bg-[#8B3A1A]"}`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5">
                  <span className="font-medium">{it.name}</span>
                  {it.tag && (
                    <span className="rounded bg-[#F1E4CF] px-1 py-px text-[9px] text-[#7A4A22]">{it.tag}</span>
                  )}
                </span>
                <span className="mt-0.5 block truncate text-[#7D6E60]">{it.note}</span>
              </span>
              <span className="font-medium tabular-nums">₹{it.price}</span>
            </li>
          ))}
        </ul>
        <div className="px-4 py-3">
          <span className="block rounded-full bg-[#3B2A1E] py-2 text-center font-medium text-white">View order · 2 items</span>
        </div>
      </div>
    </div>
  );
}
