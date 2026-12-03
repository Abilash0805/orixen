"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 3D billing counter (POS terminal, receipt printer, QR menu phone, sales chart) rendered with three.js.
 * three.js is imported only after the page is idle, so it never delays the first paint or the headline.
 * If WebGL is unavailable the box simply stays empty; nothing else on the page depends on it.
 */
export default function Hero3D({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const boot = async () => {
      try {
        const probe = document.createElement("canvas");
        if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) return;
        const { createHeroScene } = await import("./scene");
        if (cancelled) return;
        cleanup = createHeroScene(el, {
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          coarse: window.matchMedia("(pointer: coarse)").matches,
          onReady: () => setReady(true),
        });
      } catch {
        // fail quietly: the hero still reads perfectly without the 3D scene
      }
    };

    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const id = w.requestIdleCallback ? w.requestIdleCallback(boot, { timeout: 1200 }) : window.setTimeout(boot, 300);

    return () => {
      cancelled = true;
      if (!w.requestIdleCallback) window.clearTimeout(id);
      cleanup?.();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative transition-[opacity,transform] duration-1000 ease-out ${
        ready ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    />
  );
}
