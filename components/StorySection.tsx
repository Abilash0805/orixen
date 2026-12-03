"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import BrowserMockup from "./mockups/BrowserMockup";
import DashboardMockup from "./mockups/DashboardMockup";
import MenuMockup from "./mockups/MenuMockup";
import PosMockup from "./mockups/PosMockup";
import ReceiptMockup from "./mockups/ReceiptMockup";
import { ArrowRight } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type PanelKey = "web" | "menu" | "pos" | "dash";

const STEPS: { panel: PanelKey; title: string; text: string; href: string; link: string }[] = [
  {
    panel: "web",
    title: "A customer finds you on Google.",
    text: "Your website loads fast, shows up in local search and turns a visitor into a booking or an enquiry on your phone.",
    href: "/services/website-design",
    link: "Website design",
  },
  {
    panel: "menu",
    title: "They scan the QR at the table.",
    text: "Your menu opens in a second, in your brand, with today's prices and what's sold out. No app to install.",
    href: "/services/digital-menu-cards",
    link: "QR digital menus",
  },
  {
    panel: "pos",
    title: "The order lands at your counter.",
    text: "Billing takes seconds. GST is worked out, the KOT goes to the kitchen and the bill prints while the guest pays by UPI.",
    href: "/services/custom-pos-software",
    link: "Custom POS software",
  },
  {
    panel: "dash",
    title: "Stock and reports update themselves.",
    text: "Every sale reduces stock, low items get flagged, and the day's numbers are on your phone before you close.",
    href: "/services/management-software",
    link: "Management software",
  },
];

// Panels sit on an arc. The "camera" turns the arc to bring one panel to the front.
const RADIUS = 980;
const ANGLE: Record<PanelKey, number> = { web: -54, menu: -18, pos: 18, dash: 54 };
const CHIPS: Record<PanelKey, { text: string; cls: string }> = {
  web: { text: "New booking · Today 5:30 pm", cls: "-right-10 top-16" },
  menu: { text: "Order placed · Table 12", cls: "-left-24 top-24" },
  pos: { text: "KOT sent to kitchen", cls: "-right-8 -top-5" },
  dash: { text: "Sugar 1kg below reorder level", cls: "-left-12 -bottom-5" },
};

function Panel({ k }: { k: PanelKey }) {
  const width = k === "menu" ? "w-[19rem]" : "w-[38rem]";
  return (
    <div
      data-panel={k}
      className={`absolute left-1/2 top-1/2 ${width} [transform-style:preserve-3d]`}
      style={{
        transform: `translate(-50%, -50%) rotateY(${ANGLE[k]}deg) translateZ(${RADIUS}px)`,
      }}
    >
      <div className="relative [transform-style:preserve-3d]">
        {k === "web" && <BrowserMockup />}
        {k === "menu" && <MenuMockup />}
        {k === "pos" && <PosMockup />}
        {k === "dash" && <DashboardMockup />}

        {k === "pos" && (
          <div data-receipt className="absolute right-12 top-[97%] w-48 [transform:translateZ(-30px)]">
            <ReceiptMockup />
          </div>
        )}

        <span
          data-chip={k}
          className={`absolute ${CHIPS[k].cls} flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-sm font-medium text-ink shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)] [transform:translateZ(90px)]`}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {CHIPS[k].text}
        </span>
      </div>
    </div>
  );
}

export default function StorySection() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        el.dataset.ready = "true";

        const q = gsap.utils.selector(el);
        const world = q("[data-world]")[0];
        const steps = q("[data-step]");
        const panel = (k: PanelKey) => q(`[data-panel="${k}"]`)[0];
        const chip = (k: PanelKey) => q(`[data-chip="${k}"]`)[0];
        const dots = q("[data-dot]");
        const keys = STEPS.map((s) => s.panel);

        // start: focused on the website, everything else dimmed, overlays hidden
        gsap.set(world, { z: -RADIUS, rotateY: -ANGLE.web });
        gsap.set(keys.filter((k) => k !== "web").map(panel), { autoAlpha: 0.2 });
        gsap.set(keys.map(chip), { autoAlpha: 0, scale: 0.6, y: 20 });
        gsap.set(q("[data-receipt]"), { autoAlpha: 0, y: -160 });
        gsap.set(q("[data-bar]"), { scaleY: 0.08, transformOrigin: "50% 100%" });
        gsap.set(steps.slice(1), { autoAlpha: 0, y: 40 });
        gsap.set(q("[data-final]"), { autoAlpha: 0, y: 40 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${window.innerHeight * 5}`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              gsap.set(q("[data-progress]"), { scaleX: self.progress });
              const active = Math.min(dots.length - 1, Math.floor(self.progress * dots.length * 0.999));
              dots.forEach((d, i) => d.classList.toggle("is-active", i <= active));
            },
          },
        });

        // floor grid drifts for the whole story
        tl.fromTo(q("[data-floor]"), { backgroundPosition: "0px 0px" }, { backgroundPosition: "0px 640px", ease: "none", duration: 10 }, 0);

        // step 1 overlay
        tl.to(chip("web"), { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.6)" }, 0.3);

        keys.forEach((k, i) => {
          if (i === 0) return;
          const prev = keys[i - 1];
          const at = i * 2;
          tl.to(world, { rotateY: -ANGLE[k], duration: 1.2 }, at)
            .to(panel(prev), { autoAlpha: 0.2, duration: 0.8 }, at)
            .to(panel(k), { autoAlpha: 1, duration: 0.8 }, at + 0.3)
            .to(chip(prev), { autoAlpha: 0, y: -16, duration: 0.4 }, at)
            .to(steps[i - 1], { autoAlpha: 0, y: -40, duration: 0.6 }, at)
            .to(steps[i], { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, at + 0.5)
            .to(chip(k), { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.6)" }, at + 1.1);
        });

        // step-specific motion
        tl.to(q("[data-receipt]"), { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" }, 4 + 1.2);
        tl.to(q("[data-bar]"), { scaleY: 1, duration: 1, stagger: 0.08, ease: "power3.out" }, 6 + 1);

        // finale: pull the camera back to see the whole system
        tl.to(world, { z: -RADIUS - 2500, rotateY: 0, rotateX: 6, duration: 1.6, ease: "power3.inOut" }, 8.2)
          .to(keys.map(panel), { autoAlpha: 1, duration: 0.8 }, 8.4)
          .to(q("[data-receipt]"), { autoAlpha: 0, duration: 0.4 }, 8.2)
          .to(keys.map(chip), { autoAlpha: 0, duration: 0.4 }, 8.2)
          .to(steps[steps.length - 1], { autoAlpha: 0, y: -40, duration: 0.6 }, 8.2)
          .to(q("[data-final]"), { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }, 8.9)
          .to({}, { duration: 0.6 }); // short hold at the end

        return () => {
          delete el.dataset.ready;
        };
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="story-title"
      className="story group relative overflow-hidden bg-night text-white"
    >
      {/* depth: glow and perspective floor */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(50%_45%_at_68%_55%,rgba(31,94,255,0.22),transparent_70%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] [perspective:600px]">
          <div
            data-floor
            className="absolute inset-x-[-50%] bottom-[-30%] h-[160%] origin-bottom [transform:rotateX(72deg)]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(143,176,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(143,176,255,0.16) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
              maskImage: "linear-gradient(to top, #000 10%, transparent 85%)",
              WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 85%)",
            }}
          />
        </div>
      </div>

      {/* keeps receding screens from competing with the copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-[5] hidden w-[52%] bg-gradient-to-r from-night from-40% via-night/85 to-transparent md:block"
      />

      <div className="container-site relative grid gap-12 py-20 group-data-[ready=true]:h-[100svh] group-data-[ready=true]:grid-rows-[auto_minmax(0,1fr)] group-data-[ready=true]:gap-2 group-data-[ready=true]:pb-4 group-data-[ready=true]:pt-12 md:h-screen md:min-h-[44rem] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:py-0 md:group-data-[ready=true]:grid-rows-1 md:group-data-[ready=true]:py-0">
        {/* story copy */}
        <div className="relative z-10">
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/50">How it fits together</p>
          <h2 id="story-title" className="mt-4 text-3xl font-semibold tracking-tightest group-data-[ready=true]:text-[1.6rem] group-data-[ready=true]:leading-tight md:text-[2.6rem] md:leading-[1.08] md:group-data-[ready=true]:text-[2.6rem]">
            One order, from first search to closing report.
          </h2>

          <ol className="story-steps relative mt-10 space-y-14 group-data-[ready=true]:mt-6 group-data-[ready=true]:min-h-[16rem] group-data-[ready=true]:space-y-0 md:mt-12 md:min-h-[15rem] md:space-y-0">
            {STEPS.map((s, i) => (
              <li key={s.panel} data-step className="story-step">
                <p className="font-mono text-sm text-[#8FB0FF]">0{i + 1}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight group-data-[ready=true]:text-xl md:mt-3 md:text-[1.9rem] md:leading-tight md:group-data-[ready=true]:text-[1.9rem]">{s.title}</h3>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-white/65 group-data-[ready=true]:mt-2 group-data-[ready=true]:text-[0.95rem] md:group-data-[ready=true]:mt-3 md:group-data-[ready=true]:text-lg">{s.text}</p>
                <Link href={s.href} className="mt-5 inline-flex items-center gap-2 font-medium text-[#8FB0FF] hover:text-white group-data-[ready=true]:mt-3 md:group-data-[ready=true]:mt-5">
                  {s.link} <ArrowRight />
                </Link>
                {/* phones and small tablets get the screen inline instead of the 3D stage */}
                <div data-reveal className="mt-8 group-data-[ready=true]:hidden md:hidden">
                  {s.panel === "web" && <BrowserMockup />}
                  {s.panel === "menu" && <MenuMockup />}
                  {s.panel === "pos" && <PosMockup />}
                  {s.panel === "dash" && <DashboardMockup />}
                </div>
              </li>
            ))}
            <li data-final className="story-step">
              <p className="font-mono text-sm text-[#8FB0FF]">05</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-[1.9rem] md:leading-tight">
                One connected system, built around how you work.
              </h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-white/65">
                Use one piece or all of them. Each is built for your business and they share the same data.
              </p>
              <Link href="#contact" className="btn mt-6 bg-white text-ink hover:bg-white/90">
                Plan your system <ArrowRight />
              </Link>
            </li>
          </ol>

          <div className="mt-4 hidden items-center gap-4 group-data-[ready=true]:flex md:mt-12">
            <div className="flex gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} data-dot className="story-dot h-1.5 w-6 rounded-full bg-white/15 transition-colors duration-300" />
              ))}
            </div>
            <div className="h-px flex-1 bg-white/10">
              <div data-progress className="h-px origin-left scale-x-0 bg-[#8FB0FF]" />
            </div>
          </div>
        </div>

        {/* 3D stage */}
        <div aria-hidden="true" className="relative hidden h-full min-h-0 group-data-[ready=true]:block md:block">
          <div className="absolute inset-0 origin-center scale-[0.5] sm:scale-[0.58] md:scale-[0.62] lg:scale-[0.78] xl:scale-90 2xl:scale-100">
            <div className="absolute inset-0 [perspective:2000px] [perspective-origin:50%_45%]">
              <div
                data-world
                className="absolute inset-0 [transform-style:preserve-3d]"
                style={{ transform: `translateZ(-${RADIUS}px) rotateY(${-ANGLE.web}deg)` }}
              >
                {(Object.keys(ANGLE) as PanelKey[]).map((k) => (
                  <Panel key={k} k={k} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
