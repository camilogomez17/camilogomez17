"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "./page.module.css";
import GlitchCharacter from "../../components/GlitchCharacter";

const projects = [
  { name: "Portfolio", href: "https://www.c6m1lo.com" },
  { name: "Hotel BlueThree", href: "https://hotelbluethreechancay.com/" },
  { name: "Household", href: "https://householdapps.vercel.app/" },
  { name: "iProgram", href: "https://iprogram-nyc.vercel.app/" },
  { name: "Blanco Mar Hotel", href: "https://hotel-blanco-mar.vercel.app/"},
  { name: "Marcy Notebook", href: "https://marcy-notebook.vercel.app/"},
  { name: "Calle 82 Nails and Beauty Spa", href: "https://calle-82-nails-and-beauty-spa.vercel.app/"},
  { name: "Golden Tree Jewelry", href: "https://golden-tree-jewelry.vercel.app/"}
];

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>[]{}?/\\|";

function ScrambleText({ text, progress }: { text: string; progress: number }) {
  const position = text.length * progress;
  const count = Math.floor(position);
  const rendered = Array.from(text.slice(0, count), value => ({ value, settled: true }));
  if (progress > 0 && count < text.length) {
    rendered.push({ value: text[count] === " " ? " " : GLYPHS[(Math.floor(progress * 160) * 17 + count * 7) % GLYPHS.length], settled: false });
  }

  return (
    <span aria-hidden="true">
      {rendered.reduce<{ value: string; settled: boolean }[][]>((words, character) => {
        if (!words.length || character.value === " " || words[words.length - 1][0].value === " ") words.push([]);
        words[words.length - 1].push(character);
        return words;
      }, []).map((word, wordIndex) => word[0].value === " " ? " " : (
        <span key={wordIndex} style={{ display: "inline-block", maxWidth: "100%", overflowWrap: "anywhere" }}>
        <GlitchCharacter character={word.map(character => character.value).join("")} />
        </span>
      ))}
    </span>
  );
}

export default function ProjectsPage() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const next = Math.min(1, Math.max(0, (now - start) / 4000));
      setProgress(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <main className={styles.page}>
      <section className={styles.content} aria-labelledby="projects-title">
        <h1 id="projects-title" className={styles.heading}>
          <span className={styles.screenReaderOnly}>PROJECTS</span>
          <ScrambleText text="PROJECTS" progress={progress} />
        </h1>
        <nav className={styles.projectList} aria-label="Projects">
          {projects.map((project) => (
            <Link
              className={styles.projectLink}
              href={project.href}
              key={project.name}
              target="_blank"
              rel="noreferrer"
              aria-label={project.name}
            >
              <ScrambleText text={project.name} progress={progress} />
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
