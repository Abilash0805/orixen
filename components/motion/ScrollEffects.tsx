"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
// mobile address bar show/hide resizes the viewport; recalculating on every one causes jank
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Page-wide scroll motion, opt-in through data attributes in server-rendered markup:
 *   data-reveal   fades and lifts the element in when it enters the viewport
 *   data-tilt     starts tilted back and flattens as it scrolls up (hero product demo)
 *   data-parallax drifts slightly against the scroll
 * Elements stay fully visible without JavaScript and with reduced motion.
 */
export default function ScrollEffects() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // reading progress bar
      gsap.fromTo(
        "[data-scroll-progress]",
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } },
      );

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Only hide what is still below the fold, so nothing on screen flickers.
        const pending = gsap.utils
          .toArray<HTMLElement>("[data-reveal]")
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
        // opacity only (no visibility:hidden), so nothing is ever left unclickable
        gsap.set(pending, { opacity: 0, y: 28 });
        ScrollTrigger.batch(pending, {
          start: "top 88%",
          once: true,
          // also fires when a jump (anchor link) lands below the element
          onLeave: (batch) => gsap.set(batch, { opacity: 1, y: 0, overwrite: true }),
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }),
        });

        // process timeline: each step's line draws in as it scrolls into view, dot rides along
        gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((line) => {
          const step = line.parentElement!;
          const dot = step.querySelector<HTMLElement>("[data-draw-dot]");
          const st = { trigger: step, start: "top 88%", end: "top 55%", scrub: 0.5 };
          gsap.fromTo(line, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: st });
          if (dot)
            gsap.fromTo(
              dot,
              { x: 0 },
              { x: () => step.offsetWidth - dot.offsetWidth, ease: "none", scrollTrigger: { ...st, invalidateOnRefresh: true } },
            );
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 36 },
            { y: -36, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
          gsap.fromTo(
            el,
            { rotateX: 14, scale: 0.94, transformPerspective: 1400, transformOrigin: "50% 0%" },
            {
              rotateX: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 85%", end: "top 20%", scrub: 0.6 },
            },
          );
        });
      });

      // fonts and images can shift layout after first paint
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => mm.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
