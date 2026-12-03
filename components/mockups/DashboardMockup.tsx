const ROWS = [
  { item: "Basmati Rice 25kg", sku: "RC-2501", stock: 42, reorder: 20 },
  { item: "Sunflower Oil 1L", sku: "OL-1001", stock: 18, reorder: 24 },
  { item: "Toor Dal 1kg", sku: "DL-0102", stock: 96, reorder: 40 },
  { item: "Sugar 1kg", sku: "SG-0100", stock: 9, reorder: 30 },
  { item: "Tea Powder 500g", sku: "TP-0500", stock: 31, reorder: 15 },
];

const SALES = [62, 48, 71, 55, 80, 94, 67];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];

const status = (stock: number, reorder: number) =>
  stock < reorder * 0.5
    ? { label: "Low", cls: "bg-red-50 text-red-700" }
    : stock < reorder
      ? { label: "Reorder", cls: "bg-amber-50 text-amber-800" }
      : { label: "In stock", cls: "bg-emerald-50 text-emerald-700" };

export default function DashboardMockup() {
  return (
    <div
      role="img"
      aria-label="Example of an inventory management dashboard with stock levels, reorder alerts and a weekly sales chart"
      className="overflow-hidden rounded-2xl border border-line bg-white text-[11px] text-ink-soft shadow-[0_30px_60px_-34px_rgba(17,19,24,0.35)]"
    >
      <div className="grid sm:grid-cols-[8.5rem_1fr]">
        <aside className="hidden border-r border-line bg-paper p-3 sm:block">
          <p className="px-2 pb-3 font-semibold text-ink">Stockroom</p>
          <ul className="space-y-0.5">
            {["Dashboard", "Inventory", "Purchases", "Sales", "Customers", "Reports"].map((l) => (
              <li
                key={l}
                className={`rounded-md px-2 py-1.5 ${l === "Inventory" ? "bg-white font-medium text-ink shadow-sm" : "text-muted"}`}
              >
                {l}
              </li>
            ))}
          </ul>
        </aside>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-ink">Inventory · All branches</p>
            <span className="rounded-md border border-line px-2 py-1 text-muted">Export</span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              ["Stock value", "₹18.4 L"],
              ["Below reorder", "12 items"],
              ["Open POs", "5"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-lg border border-line p-2.5">
                <p className="text-muted">{k}</p>
                <p className="mt-1 text-[14px] font-semibold text-ink">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 md:grid-cols-[1fr_9rem]">
            <table className="w-full whitespace-nowrap text-left">
              <thead className="text-muted">
                <tr className="border-b border-line">
                  <th className="py-1.5 font-normal">Item</th>
                  <th className="hidden py-1.5 font-normal sm:table-cell">SKU</th>
                  <th className="py-1.5 text-right font-normal">Stock</th>
                  <th className="py-1.5 pl-2 text-right font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => {
                  const s = status(r.stock, r.reorder);
                  return (
                    <tr key={r.sku} className="border-b border-line/70 last:border-0">
                      <td className="py-1.5 text-ink">{r.item}</td>
                      <td className="hidden py-1.5 text-muted sm:table-cell">{r.sku}</td>
                      <td className="py-1.5 text-right tabular-nums">{r.stock}</td>
                      <td className="py-1.5 pl-2 text-right">
                        <span className={`rounded px-1.5 py-0.5 ${s.cls}`}>{s.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <div className="hidden rounded-lg border border-line p-2.5 md:block">
              <p className="text-muted">Sales, last 7 days</p>
              <div className="mt-3 flex h-24 items-end gap-1.5 border-b border-line">
                {SALES.map((v, i) => (
                  <div
                    key={i}
                    data-bar
                    className={`flex-1 rounded-t-sm ${i === 5 ? "bg-accent" : "bg-accent/25"}`}
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
              <div className="mt-1 flex gap-1.5">
                {DAYS.map((d, i) => (
                  <span key={i} className="flex-1 text-center text-[9px] text-muted">{d}</span>
                ))}
              </div>
              <p className="mt-2 text-muted">Best day: Saturday</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
