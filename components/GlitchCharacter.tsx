"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>[]{}?/\\|";

export default function GlitchCharacter({ character: word }: { character: string }) {
  const [glitch, setGlitch] = useState<string | null>(null);

  useEffect(() => {
    if (!word.trim()) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;
    let frame: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (motion.matches || document.visibilityState !== "visible" || Math.random() > 0.18) {
          schedule();
          return;
        }
        const letters = Array.from(word);
        const locks = letters.map(() => 0.25 + Math.random() * 0.72);
        const start = performance.now();
        const tick = () => {
          if (motion.matches || document.visibilityState !== "visible") {
            setGlitch(null);
            schedule();
            return;
          }
          const progress = (performance.now() - start) / 420;
          if (progress >= 1) {
            setGlitch(null);
            schedule();
            return;
          }
          setGlitch(letters.map((c, i) =>
            /\s/.test(c) || progress >= locks[i]
              ? c
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          ).join(""));
          frame = window.setTimeout(tick, 25 + Math.random() * 35);
        };
        tick();
      }, 45000 + Math.random() * 150000);
    };
    setGlitch(null);
    schedule();
    return () => { window.clearTimeout(timer); window.clearTimeout(frame); };
  }, [word]);

  return (
    <span className="word-glitch">
      <span className={glitch ? "word-glitch-original word-glitch-active" : "word-glitch-original"}>{word}</span>
      {glitch && <span className="word-glitch-overlay" aria-hidden="true" data-glyphs={glitch}>{glitch}</span>}
    </span>
  );
}
