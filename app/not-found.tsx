import Link from "next/link";
import { SERVICES } from "@/lib/services";

export default function NotFound() {
  return (
    <section className="container-site py-24 md:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tightest md:text-5xl">This page doesn&apos;t exist.</h1>
      <p className="mt-5 max-w-lg text-lg text-muted">
        The link may be old or mistyped. Here is where you can go instead:
      </p>
      <ul className="mt-8 space-y-2">
        <li>
          <Link href="/" className="link">Home</Link>
        </li>
        {SERVICES.map((s) => (
          <li key={s.slug}>
            <Link href={`/services/${s.slug}`} className="link">{s.name}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
