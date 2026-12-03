"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { SERVICES } from "@/lib/services";

const NAV = [
  { label: "Industries", href: "/#industries" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/#faq" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="container-site flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Orixen Digital, home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-[0.93rem] text-ink-soft">
            <li className="group relative">
              <Link href="/#services" className="rounded-full px-3 py-2 hover:bg-ink/5">
                Services
              </Link>
              <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="w-72 rounded-xl border border-line bg-white p-2 shadow-[0_12px_32px_-12px_rgba(17,19,24,0.18)]">
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="block rounded-lg px-3 py-2.5 hover:bg-paper"
                      >
                        <span className="block font-medium text-ink">{s.name}</span>
                        <span className="mt-0.5 block text-[0.8rem] text-muted">
                          {s.highlights.join(" · ")}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="rounded-full px-3 py-2 hover:bg-ink/5">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Link href="/#contact" className="btn-primary !py-2.5 text-[0.9rem]">
            Get a quote
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 flex h-10 w-10 items-center justify-center rounded-full lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-200 ${
                open ? "top-1.5 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-200 ${
                open ? "top-1.5 -rotate-45" : "top-3"
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="container-site py-6">
            <p className="eyebrow">Services</p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 text-lg font-medium"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 space-y-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block py-2 text-lg text-ink-soft"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/#contact" onClick={() => setOpen(false)} className="btn-primary mt-8 w-full">
              Get a quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
