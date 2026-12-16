"use client";

import { useEffect, useRef } from "react";

const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>[]{}?/\\|";

export default function Reveal({ text, delay }: { text: string; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || motion.matches) return;

    const start = performance.now() + delay;
    let timer: number;
    function stop() {
      window.clearTimeout(timer);
      if (node) node.textContent = text;
    }
    function tick() {
      if (!node) return;
      const cursor = Math.floor((performance.now() - start) / 31);
      if (cursor >= text.length) return stop();
      node.textContent = Array.from(text, (letter, i) => {
        if (i < cursor || letter === " ") return letter;
        if (i >= cursor + 4) return " ";
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      }).join("");
      timer = window.setTimeout(tick, 31);
    }
    tick();
    motion.addEventListener("change", stop);
    return () => {
      stop();
      motion.removeEventListener("change", stop);
    };
  }, [text, delay]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" ref={ref} style={{ whiteSpace: "pre" }}>{text}</span>
    </>
  );
}
