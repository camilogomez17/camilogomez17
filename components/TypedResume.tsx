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

type TypedTextProps = {
  children: string;
  className?: string;
  speedMultiplier?: number;
};

function TypedText({ children, className, speedMultiplier = 1 }: TypedTextProps) {
  const text = children;
  const typing = useContext(TypingEnabled);
  const [visibleCount, setVisibleCount] = useState(() => typing ? 0 : text.length);
  const [wordsPerMinute] = useState(() => 70 + Math.floor(Math.random() * 31));

  useEffect(() => {
    if (!typing) { setVisibleCount(text.length); return; }
    setVisibleCount(0);
    let index = 0;
    let timeoutId: number | undefined;

    const typeNextCharacter = () => {
      index += 1;
      setVisibleCount(index);
      if (index < text.length) {
        timeoutId = window.setTimeout(typeNextCharacter, 12000 / (wordsPerMinute * speedMultiplier));
      }
    };

    if (text.length > 0) {
      timeoutId = window.setTimeout(typeNextCharacter, 12000 / (wordsPerMinute * speedMultiplier));
    }

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [text, wordsPerMinute, speedMultiplier, typing]);

  return (
    <span className={className} aria-label={text}>
      {text.slice(0, visibleCount).split(/(\s+)/).map((word, wordIndex) => /^\s+$/.test(word) ? word : (
        <span key={wordIndex} style={{ display: "inline-block", maxWidth: "100%", overflowWrap: "anywhere" }}>
          <MatrixCharacter character={word} />
        </span>
      ))}
      <span className="sr-only">{text.slice(visibleCount)}</span>
    </span>
  );
}

const contactLinks = [
  { label: "Email", href: "mailto:jgomezval@icloud.com" },
  { label: "GitHub", href: "https://github.com/camilogomez17" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/camilogomezvalencia" },
  { label: "WhatsApp", href: "https://wa.me/16467341542?s=p" },
];

function TypedLinks() {
  const typing = useContext(TypingEnabled);
  const [visibleCount, setVisibleCount] = useState(0);
  const [wordsPerMinute] = useState(() => 70 + Math.floor(Math.random() * 31));
  const totalLength = contactLinks.reduce((sum, link) => sum + link.label.length, 0);

  useEffect(() => {
    if (!typing) { setVisibleCount(totalLength); return; }
    let index = 0;
    const intervalId = window.setInterval(() => {
      index += 1;
      setVisibleCount(index);
      if (index >= totalLength) window.clearInterval(intervalId);
    }, 12000 / wordsPerMinute);

    return () => window.clearInterval(intervalId);
  }, [totalLength, wordsPerMinute, typing]);

  let offset = 0;

  return (
    <div className="professional-resume-links">
      {contactLinks.map((link) => {
        const start = offset;
        offset += link.label.length;
        const count = Math.max(0, Math.min(link.label.length, (typing ? visibleCount : totalLength) - start));
        return (
          <a
            href={link.href}
            key={link.label}
            target={link.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
            aria-label={link.label}
          >
            <MatrixCharacter character={link.label.slice(0, count)} />
            <span className="sr-only">{link.label.slice(count)}</span>
          </a>
        );
      })}
    </div>
  );
}

export default function TypedResume() {
  const [category, setCategory] = useState<Profile>("Software Engineering");
  const { headline, summary, experience, skills } = profiles[category];
  const [initialTyping, setInitialTyping] = useState(true);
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
      <div key={category}>
      <header className="professional-resume-header">
        <h1><TypedText>Camilo Gomez</TypedText></h1>
        <p className="professional-resume-headline"><TypedText>{headline}</TypedText></p>
        <div className="professional-resume-contact" aria-label="Contact information">
          <span><TypedText>New York, NY</TypedText></span>
          
          <TypedLinks />
        </div>
      </header>

      <section className="professional-resume-section" aria-labelledby="professional-summary">
        <h2 id="professional-summary"><TypedText>Professional Summary</TypedText></h2>
        <p><TypedText speedMultiplier={2}>{summary}</TypedText></p>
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
              {item.description && <p><TypedText speedMultiplier={2}>{item.description}</TypedText></p>}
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
      </TypingEnabled.Provider>
    </main>
  );
}
