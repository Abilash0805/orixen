import { Plus } from "./Icons";

export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1.05rem] font-medium leading-snug text-ink">{item.q}</h3>
            <span className="mt-0.5 shrink-0 rounded-full border border-line p-1 text-muted transition-transform duration-200 group-open:rotate-45">
              <Plus />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-10 leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
