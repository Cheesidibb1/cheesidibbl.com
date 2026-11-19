"use client";

import { useEffect, useState } from "react";

/** Cycles through words; stays on the first word for reduced-motion users. */
export default function RotatingText({ words, interval = 2200 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words, interval]);

  return (
    <span className="bg-[#000080] px-2 text-white w95-keep" aria-live="polite">
      {words[i]}
      <span className="w95-blink">_</span>
    </span>
  );
}
