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

function ScrambleText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [rendered, setRendered] = useState<{ value: string; settled: boolean }[]>([]);

  useEffect(() => {
    let cancelled = false;
    const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    async function animate() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setRendered(Array.from(text, (value) => ({ value, settled: true })));
        return;
      }

      await pause(delay);
      let output: { value: string; settled: boolean }[] = [];

      for (const character of text) {
        if (cancelled) return;
        if (character === " ") {
          output = [...output, { value: character, settled: true }];
          setRendered(output);
          continue;
        }

        const changes = 2 + Math.floor(Math.random() * 6);
        for (let i = 0; i < changes; i += 1) {
          if (cancelled) return;
          const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          setRendered([...output, { value: glyph, settled: false }]);
          await pause(24 + Math.floor(Math.random() * 34));
        }

        output = [...output, { value: character, settled: true }];
        setRendered(output);
        await pause(34);
      }
    }

    animate();
    return () => { cancelled = true; };
  }, [text, delay]);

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
  return (
    <main className={styles.page}>
      <section className={styles.content} aria-labelledby="projects-title">
        <h1 id="projects-title" className={styles.heading}>
          <span className={styles.screenReaderOnly}>PROJECTS</span>
          <ScrambleText text="PROJECTS" delay={220} />
        </h1>
        <nav className={styles.projectList} aria-label="Projects">
          {projects.map((project, index) => (
            <Link
              className={styles.projectLink}
              href={project.href}
              key={project.name}
              target="_blank"
              rel="noreferrer"
              aria-label={project.name}
              style={{ "--cascade-index": index } as CSSProperties & { "--cascade-index": number }}
            >
              <ScrambleText text={project.name} delay={1050 + index * 520} />
            </Link>
          ))}
        </nav>
      </section>
    </main>
  );
}
