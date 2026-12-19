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
    // Let all three lines settle before the first burst.
    const words = Array.from(text.matchAll(/\S+/g));
    function burst() {
      if (!node || motion.matches || !words.length) return;
      if (document.hidden || node.closest("a:is(:hover, :focus)")) {
        node.textContent = text;
        timer = window.setTimeout(burst, 1500);
        return;
      }
      const match = words[Math.floor(Math.random() * words.length)];
      const word = match[0];
      const offset = match.index ?? 0;
      const locks = Array.from(word, () => 2 + Math.floor(Math.random() * 7));
      let frame = 0;
      function scramble() {
        if (!node) return;
        if (frame >= 8 || document.hidden || node.closest("a:is(:hover, :focus)")) {
          node.textContent = text;
          timer = window.setTimeout(burst, 12000 + Math.random() * 12000);
          return;
        }
        const value = Array.from(word, (letter, i) =>
          frame >= locks[i] ? letter : glyphs[Math.floor(Math.random() * glyphs.length)]
        ).join("");
        node.textContent = text.slice(0, offset) + value + text.slice(offset + word.length);
        frame += 1;
        timer = window.setTimeout(scramble, 45);
      }
      scramble();
    }
    function tick() {
      if (!node) return;
      const cursor = Math.floor((performance.now() - start) / 31);
      if (cursor >= text.length) {
        node.textContent = text;
        timer = window.setTimeout(burst, 1800 + delay * 8);
        return;
      }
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
