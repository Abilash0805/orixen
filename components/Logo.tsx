import Image from "next/image";

export default function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-[10px] bg-black">
        <Image src="/logo.png" alt="" width={44} height={44} priority className="max-w-none" />
      </span>
      <span
        className={`text-[1.05rem] font-semibold tracking-[-0.01em] ${inverted ? "text-white" : "text-ink"}`}
      >
        Orixen<span className={inverted ? "text-white/55" : "text-muted"}> Digital</span>
      </span>
    </span>
  );
}
