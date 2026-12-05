"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン";

export default function MatrixRain() {
  const label = "CREATE MY WEBSITE";
  const [decoded, setDecoded] = useState(label);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const timer = window.setInterval(() => {
      frame++;
      setDecoded(label.split("").map((char, index) =>
        index < frame || char === " " ? char : GLYPHS[Math.floor(Math.random() * 36)]
      ).join(""));
      if (frame >= label.length) window.clearInterval(timer);
    }, 85);
    return () => window.clearInterval(timer);
  }, []);
  const email = "mailto:c6m1lo@proton.me?subject=" + encodeURIComponent("Website inquiry") +
    "&body=" + encodeURIComponent("Hey, I’d like to make a website, here’s the details.\r\n\r\nWebsite description:\r\nBudget:\r\nTimeframe:");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let columns: number[] = [];
    let animationFrame = 0;
    const fontSize = 16;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      columns = Array.from({ length: Math.ceil(width / fontSize) }, () =>
        Math.random() * (height / fontSize)
      );
      context.fillStyle = "#020704";
      context.fillRect(0, 0, width, height);
    };

    const draw = () => {
      context.fillStyle = "rgba(2, 7, 4, 0.075)";
      context.fillRect(0, 0, width, height);
      context.font = `${fontSize}px "JetBrains Mono", monospace`;

      columns.forEach((position, index) => {
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = index * fontSize;
        const y = position * fontSize;
        const isHead = Math.random() > 0.975;
        context.fillStyle = isHead ? "#d8ffe0" : "rgba(40, 220, 105, 0.72)";
        context.fillText(glyph, x, y);

        if (y > height && Math.random() > 0.975) {
          columns[index] = 0;
        } else {
          columns[index] += 0.35 + Math.random() * 0.55;
        }
      });

      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();
    if (!reducedMotion) draw();
    else {
      context.fillStyle = "rgba(2, 7, 4, 0.92)";
      context.fillRect(0, 0, width, height);
      context.font = `${fontSize}px "JetBrains Mono", monospace`;
      context.fillStyle = "rgba(40, 220, 105, 0.6)";
      columns.forEach((position, index) => {
        context.fillText(
          GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          index * fontSize,
          (position % Math.max(1, height / fontSize)) * fontSize
        );
      });
    }

    window.addEventListener("resize", resize);
    if (reducedMotion) window.removeEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="matrix-home" aria-label="Animated falling green Matrix code">
      <canvas ref={canvasRef} className="matrix-canvas" aria-hidden="true" />
      <div className="matrix-vignette" aria-hidden="true" />
      <div className="website-cta-position">
        <a className="website-cta" href={email} aria-label="Create my website — email inquiry">
          <span aria-hidden="true">{decoded}</span>
        </a>
      </div>
      <style jsx>{`
        .website-cta-position {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          z-index: 2;
          pointer-events: none;
          padding: 16px;
        }
        .website-cta {
          pointer-events: auto;
          display: block;
          background: #fff;
          color: #000;
          width: min(220px, 100%);
          padding: 18px 12px;
          text-align: center;
          font: 14px "JetBrains Mono", monospace;
          text-decoration: none;
          border-radius: 0;
          animation: website-hatch 1.25s cubic-bezier(.65,0,.25,1) both;
        }
        .website-cta:focus-visible { outline: 2px solid #fff; outline-offset: 5px; }
        @keyframes website-hatch {
          from { clip-path: inset(0 100% 0 0); }
          to { clip-path: inset(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .website-cta { animation: none; }
        }
      `}</style>
    </div>
  );
}
