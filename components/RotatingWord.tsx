"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Cycles through words in place, e.g. "your restaurant" → "your clinic". Server-renders the first word.
 * Every word sits in the same grid cell (the inactive ones invisible), so the slot is always as wide as
 * the longest word and the rest of the line never shifts.
 */
export default function RotatingWord({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % words.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className="relative inline-grid overflow-hidden pb-[0.12em] text-left align-baseline [grid-template-areas:'w']">
      {words.map((w) => (
        <span key={w} aria-hidden className="invisible [grid-area:w]">
          {w}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-110%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="[grid-area:w]"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
