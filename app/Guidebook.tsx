"use client";

import { useRef, useState, type ReactNode } from "react";
import { chapters, type Topic } from "./curriculum";
import styles from "./Guidebook.module.css";

function Topics({ items }: { items: Topic[] }) {
  return (
    <ul>
      {items.map(item => typeof item === "string"
        ? <li key={item}>{item}</li>
        : <li key={item[0]}><strong>{item[0]}</strong><Topics items={item.slice(1)} /></li>
      )}
    </ul>
  );
}

const outline = [
  ["Foundations", "Mathematics, computing, algorithms"],
  ["Development", "Requirements, architecture, design, construction"],
  ["Assurance", "Testing, security, quality"],
  ["Operations", "Deployment, infrastructure, maintenance"],
  ["Management", "Planning, processes, resources"],
  ["Professional practice", "Economics, ethics, communication"],
];

export default function Guidebook({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const chapter = chapters[index - 1];
  const last = chapters.length + 1;
  const title = chapter?.title ?? (index ? "Learning in practice" : "Software engineering");

  function toggle(show: boolean) {
    setOpen(show);
    requestAnimationFrame(() => (show ? close : trigger).current?.focus({ preventScroll: true }));
  }

  return (
    <div className={styles.stage} data-open={open}
      onKeyDown={event => {
        if (!open) return;
        if (event.key === "Escape") toggle(false);
        if (event.target instanceof HTMLSelectElement) return;
        if (event.key === "ArrowLeft") setIndex(i => Math.max(0, i - 1));
        if (event.key === "ArrowRight") setIndex(i => Math.min(last, i + 1));
      }}>
      <div className={styles.cover} inert={open}>
        <div aria-hidden="true">{children}</div>
        <button ref={trigger} type="button" onClick={() => toggle(true)}
          aria-controls="reader" aria-expanded={open} className={styles.trigger}>
          <span>Open guidebook ↗</span>
        </button>
      </div>
      <div id="reader" className={styles.reader} inert={!open}>
        <div className={styles.bar}>
          <select aria-label="Jump to chapter" value={index} onChange={e => setIndex(Number(e.target.value))}>
            <option value={0}>Introduction</option>
            {chapters.map((entry, i) => <option key={entry.title} value={i + 1}>{i + 1}. {entry.title}</option>)}
            <option value={last}>Learning in practice</option>
          </select>
          <button ref={close} onClick={() => toggle(false)}>Close ×</button>
        </div>
        <div className={styles.spread} key={index}>
          <article className={styles.sheet} tabIndex={0} aria-label={title}>
            <small>{chapter ? "Chapter " + index : index ? "Afterword" : "Introduction"}</small>
            <h3 aria-live="polite">{title}</h3>
            {chapter ? <>
              <p>{chapter.lesson}</p>
              <h4>Try it</h4>
              <p>{chapter.exercise}</p>
            </> : index ? <>
              <p>At Marcy, my Python coursework fits into software construction, especially programming fundamentals and object-oriented programming.</p>
              <p>Building websites for clients takes me into design, web development, deployment and maintenance. Programming is one part of engineering a system that people can depend on.</p>
            </> : <>
              <p>Software engineering is the systematic application of engineering principles to the design, development, testing, deployment and maintenance of software systems.</p>
              <p>This guide combines the IEEE Software Engineering Body of Knowledge (SWEBOK) with practical industry specializations.</p>
              <p>Choose a chapter above or turn the page to start with computing foundations.</p>
            </>}
          </article>
          <article className={styles.sheet} tabIndex={0} aria-label={chapter ? "Topics" : index ? "References" : "Overview"}>
            <small>{chapter ? "Topics" : index ? "References" : "The overarching structure"}</small>
            {chapter ? <Topics items={chapter.topics} /> : index ? <>
              <h4>Further reading</h4>
              <p><a href="https://en.wikipedia.org/wiki/Outline_of_software_engineering">Wikipedia — Outline of software engineering ↗</a></p>
              <p><a href="https://www.computer.org/education/bodies-of-knowledge/software-engineering">IEEE — Software Engineering Body of Knowledge (SWEBOK) ↗</a></p>
              <p>This guide synthesizes the two frameworks. Some topics overlap across chapters.</p>
            </> : <dl>{outline.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>}
          </article>
        </div>
        <div className={styles.bar}>
          <button disabled={!index} onClick={() => setIndex(index - 1)}>← Prev</button>
          <span>{index * 2 + 1} – {index * 2 + 2} / {2 * (last + 1)}</span>
          <button disabled={index === last} onClick={() => setIndex(index + 1)}>Next →</button>
        </div>
      </div>
    </div>
  );
}
