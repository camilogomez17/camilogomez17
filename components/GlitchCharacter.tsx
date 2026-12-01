"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>[]{}?/\\|";

export default function GlitchCharacter({ character: word }: { character: string }) {
  const [glitch, setGlitch] = useState<string | null>(null);

  useEffect(() => {
    if (!word.trim()) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    let reset: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (!motion.matches && document.visibilityState === "visible") {
          setGlitch(Array.from(word, c => /\s/.test(c) ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join(""));
          reset = window.setTimeout(() => { setGlitch(null); schedule(); }, 420);
        } else schedule();
      }, 18000 + Math.random() * 90000);
    };
    schedule();
    return () => { window.clearTimeout(timer); window.clearTimeout(reset); };
  }, [word]);

  return (
    <span className="word-glitch">
      <span className={glitch ? "word-glitch-original word-glitch-active" : "word-glitch-original"}>{word}</span>
      {glitch && <span className="word-glitch-overlay" aria-hidden="true" data-glyphs={glitch}>{glitch}</span>}
    </span>
  );
}
