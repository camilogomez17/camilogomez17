"use client";

import { createContext, useContext, useEffect, useState } from "react";
function MatrixCharacter({ character }: { character: string }) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const typing = useContext(TypingEnabled);
  useEffect(() => {
    setScrambled(null);
    if (!character || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const glyphs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソ";
    let timer: number;
    let cancelled = false;
    const run = () => {
      const start = performance.now();
      const duration = typing ? 220 : 450 + Math.random() * 300;
      const tick = () => {
        if (cancelled) return;
        const progress = Math.min(1, (performance.now() - start) / duration);
        if (progress === 1) {
          setScrambled(null);
          timer = window.setTimeout(run, 12000 + Math.random() * 28000);
          return;
        }
        setScrambled(Array.from(character, (c, i) =>
          /\s/.test(c) || i / character.length < progress ? c :
          glyphs[Math.floor(Math.random() * glyphs.length)]
        ).join(""));
        timer = window.setTimeout(tick, 35 + Math.random() * 55);
      };
      tick();
    };
    timer = window.setTimeout(run, typing ? 12000 + Math.random() * 28000 : Math.random() * 180);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [character, typing]);
  return <span style={{ position: "relative" }} aria-hidden="true">
    <span style={{ visibility: scrambled === null ? "visible" : "hidden" }}>{character}</span>
    {scrambled !== null && <span style={{ position: "absolute", inset: 0, color: "#00FF41", fontFamily: "monospace", whiteSpace: "nowrap", overflow: "hidden" }}>{scrambled}</span>}
  </span>;
}

const engineeringSkills = [
  { label: "Frontend", value: "HTML, CSS, JavaScript, TypeScript, React, Next.js" },
  { label: "Backend", value: "Node.js, Express, Python," },
  { label: "Cloud & services", value: "Vercel, OAuth, Stripe, AWS" },
  { label: "Tools", value: "VS Code, Git, GitHub, Quality Assurance" },
  { label: "Operating systems", value: "Linux, Windows, macOS" },
  { label: "Languages", value: "English, Spanish" },
];

const engineeringExperience: { role: string; company: string; dates: string; description?: string }[] = [
  { role: "Front End Developer", company: "", dates: "2026–Present", description: "Develop responsive websites and web applications, translating client requirements into functional user interfaces." },
  { role: "Spanish Data Annotation Specialist", company: "Uber AI Solutions", dates: "2026", description: "Annotate Spanish-language data to support AI language understanding and data quality." },
  { role: "Clinical NLP Annotation Specialist", company: "Centific", dates: "2025", description: "Annotate clinical language data to support natural language processing in healthcare." },
  { role: "Medical Interpreter", company: "Propio Language Services", dates: "2024–2026", description: "Facilitated accurate English–Spanish medical communication while preserving patient confidentiality." },
  { role: "Certified Medical Interpreter", company: "Kelly Services", dates: "2024", description: "Delivered real-time medical interpretation and supported patient onboarding and service issue resolution." },
  { role: "Freelance Medical Interpreter", company: "Self-employed", dates: "2023", description: "Provided English–Spanish medical interpretation services." },
];

const profiles = {
  "Software Engineering": {
    headline: "Software Engineering Fellow",
    summary: "Marcy Labs Software Engineering Fellow and front-end developer.",
    experience: engineeringExperience.slice(0, 1),
    skills: engineeringSkills,
  },
  "Medical Data Analytics": {
    headline: "Clinical NLP & Medical Data Annotation Specialist",
    summary: "Experience in clinical NLP annotation, Spanish-language AI data annotation and English–Spanish medical interpretation.",
    experience: engineeringExperience.slice(1),
    skills: [
      { label: "Data", value: "Clinical NLP annotation, Spanish-language data annotation, quality assurance" },
      { label: "Healthcare", value: "Medical terminology, medical interpretation, patient confidentiality" },
      { label: "Programming", value: "Python, JavaScript" },
      { label: "Languages", value: "English, Spanish" },
    ],
  },
  "Chef and Nutritionist": {
    headline: "Cook / Barista / Nutritionist",
    summary: "Food service professional with experience in kitchen preparation, restaurant operations and beverage service across multiple culinary traditions.",
    experience: [
      { role: "Line Cook / Prep Cook", company: "KPOT Korean BBQ & Hot Pot", dates: "2025", description: "Worked in line cooking and food preparation in a Korean BBQ and hot pot restaurant." },
      { role: "Delivery Courier", company: "Uber Eats", dates: "2024–2025", description: "Picked up restaurant orders and delivered them to customers." },
      { role: "Barista", company: "Gongcha Taiwan", dates: "2022", description: "Prepared beverages and supported customer service." },
      { role: "Chipotle Crew Member", company: "Chipotle Mexican Grill", dates: "2020–2021", description: "Supported food preparation and restaurant service." },
      { role: "Employee", company: "Dairy Queen", dates: "2017–2018", description: "Helped serve customers and supported daily store operations." },
    ],
    skills: [
      { label: "Kitchen", value: "Line cooking, food preparation, beverage preparation" },
      { label: "Cuisines", value: "Colombian, Mexican, Ecuadorian, American, Italian, Korean, Japanese" },
      { label: "Languages", value: "English, Spanish" },
    ],
  },
};

type Profile = keyof typeof profiles;

const TypingEnabled = createContext(true);
const TypingProgress = createContext(1);
const TYPING_DURATION_MS = 4000;

type TypedTextProps = {
  children: string;
  className?: string;
};

function TypedText({ children, className }: TypedTextProps) {
  const text = children;
  const progress = useContext(TypingProgress);
  const visibleCount = Math.floor(text.length * progress);
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>[]{}?/";
  const pending = progress > 0 && visibleCount < text.length
    ? (/\s/.test(text[visibleCount]) ? text[visibleCount] : glyphs[(Math.floor(progress * 160) * 17 + visibleCount * 7) % glyphs.length])
    : "";
  const displayed = text.slice(0, visibleCount) + pending;

  return (
    <span className={className} aria-label={text}>
      {displayed.split(/(\s+)/).map((word, wordIndex) => /^\s+$/.test(word) ? word : (
        <span key={wordIndex} style={{ display: "inline-block", maxWidth: "100%", overflowWrap: "anywhere" }}>
          <MatrixCharacter character={word} />
        </span>
      ))}
      <span className="sr-only">{text.slice(visibleCount)}</span>
    </span>
  );
}

export default function TypedResume() {
  const [category, setCategory] = useState<Profile>("Software Engineering");
  const { headline, summary, experience, skills } = profiles[category];
  const [initialTyping, setInitialTyping] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!initialTyping || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const next = Math.min(1, Math.max(0, (now - start) / TYPING_DURATION_MS));
      setProgress(next);
      if (next < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [initialTyping]);
  useEffect(() => {
    const categories = Object.keys(profiles) as Profile[];
    const move = (direction: number) => {
      setInitialTyping(false);
      setCategory(previous => {
        const index = categories.indexOf(previous);
        return categories[(index + direction + categories.length) % categories.length];
      });
    };

    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.detail === 0 || event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea, [contenteditable]")) return;
      if (window.getSelection()?.type === "Range") return;

      move(event.clientX < window.innerWidth / 2 ? -1 : 1);
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);
  return (
    <main className="professional-resume" aria-label="Professional resume">
      <TypingEnabled.Provider value={initialTyping}>
      <TypingProgress.Provider value={initialTyping ? progress : 1}>
      <div key={category}>
      <header className="professional-resume-header">
        <h1><TypedText>Camilo Gomez</TypedText></h1>
        <p className="professional-resume-headline"><TypedText>{headline}</TypedText></p>
        <p className="professional-resume-contact"><TypedText>New York, NY</TypedText></p>
      </header>

      <section className="professional-resume-section" aria-labelledby="professional-summary">
        <h2 id="professional-summary"><TypedText>Professional Summary</TypedText></h2>
        <p><TypedText>{summary}</TypedText></p>
      </section>

      <section className="professional-resume-section" aria-labelledby="professional-experience">
        <h2 id="professional-experience"><TypedText>Professional Experience</TypedText></h2>
        <div className="professional-resume-entries">
          {experience.map((item) => (
            <article className="professional-resume-entry" key={item.role + item.company}>
              <div className="professional-resume-entry-heading">
                <h3><TypedText>{item.role}</TypedText></h3>
                <span className="professional-resume-dates"><TypedText>{item.dates}</TypedText></span>
              </div>
              {item.company && <p className="professional-resume-company"><TypedText>{item.company}</TypedText></p>}
              {item.description && <p><TypedText>{item.description}</TypedText></p>}
            </article>
          ))}
        </div>
      </section>

      <section className="professional-resume-section" aria-labelledby="professional-education">
        <h2 id="professional-education"><TypedText>Education</TypedText></h2>
        {category === "Chef and Nutritionist" && (
          <article className="professional-resume-entry">
            <div className="professional-resume-entry-heading">
              <h3><TypedText>International Sports Sciences Association (ISSA)</TypedText></h3>
            </div>
            <p className="professional-resume-company"><TypedText>Nutritionist Course</TypedText></p>
          </article>
        )}
        <article className="professional-resume-entry">
          <div className="professional-resume-entry-heading">
            <h3><TypedText>Marcy Labs</TypedText></h3>
            <span className="professional-resume-dates"><TypedText>September 2026 – Present</TypedText></span>
          </div>
          <p className="professional-resume-company"><TypedText>Software Engineering Fellowship</TypedText></p>
        </article>
      </section>

      <section className="professional-resume-section" aria-labelledby="professional-skills">
        <h2 id="professional-skills"><TypedText>{category === "Chef and Nutritionist" ? "Culinary Skills" : "Technical Skills"}</TypedText></h2>
        <dl className="professional-resume-skills">
          {skills.map((skill) => (
            <div className="professional-resume-skill" key={skill.label}>
              <dt><TypedText>{skill.label}</TypedText></dt>
              <dd><TypedText>{skill.value}</TypedText></dd>
            </div>
          ))}
        </dl>
      </section>
      </div>
      </TypingProgress.Provider>
      </TypingEnabled.Provider>
    </main>
  );
}
