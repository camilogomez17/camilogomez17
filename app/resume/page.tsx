import Link from "next/link";
import Studio from "../Studio";
export const metadata={title:"Résumé",alternates:{canonical:"/resume"}};
export default function Resume(){return <Studio>
<nav id="top"><Link className="brand" href="/#top"><span className="mark"></span>Camilo Studio</Link><div className="row"><Link href="/#work">Work</Link><Link href="/#services">Services</Link><Link href="/#about">About</Link><Link href="/resume">Résumé</Link></div><Link className="btn" href="/#contact">Let’s talk <span>↗</span></Link></nav><section className="cv"><small>New York, NY · English and Spanish</small><h1>Juan Camilo Gomez Valencia</h1>
<p>Front-end developer and medical interpreter. I build bilingual websites and bring experience in clinical language data, hospitality and customer service to my work.</p>
<a href="mailto:jgomezval@icloud.com">jgomezval@icloud.com ↗</a>
<h2>Experience</h2>
<article><div><h3>Independent front-end developer</h3><p>I design and deploy multilingual websites, from the initial client brief through search optimization, DNS setup and testing.</p></div><span>Sep 2026 – Present</span></article>
<article><div><h3>Uber AI Solutions</h3><p>Annotated Spanish-language datasets and checked examples for linguistic accuracy and context.</p></div><span>Feb – Aug 2026</span></article>
<article><div><h3>Centific</h3><p>Annotated clinical text for natural language processing using medical terminology.</p></div><span>Jun – Aug 2025</span></article>
<article><div><h3>Propio Language Services</h3><p>Interpreted English and Spanish during medical appointments while maintaining confidentiality.</p></div><span>Aug 2024 – Jan 2026</span></article>
<article><div><h3>Kelly Services</h3><p>Provided remote medical interpretation for patients and clinicians.</p></div><span>Jan – Jul 2024</span></article>
<article><div><h3>Hospitality</h3><p>Line and prep cook at KPOT, barista at Gong Cha and crew member at Chipotle.</p></div><span>2020 – 2025</span></article>
<h2>Education</h2><p>The Marcy Lab School · Software Engineering Fellowship, Sep 2026 – 2027 (expected)</p><p>ISSA · Nutritionist coursework<br/>North Bergen High School · Diploma, 2021</p>
<h2>Selected projects</h2><p>Hotel BlueThree Chancay, a shared household planner, a medical transcription and translation tool, a noise gate and this portfolio.</p><Link href="/projects">Explore projects ↗</Link>
<h2>Skills</h2><p>Python, JavaScript, TypeScript, HTML, CSS, React, Next.js, Node.js, Tailwind CSS, Electron, Git, Vercel and Linux.</p><p>Clinical data annotation, bilingual interpretation, translation, quality assurance and client communication.</p>
<h2>Credentials</h2><p>Certified Medical Interpreter (CMI) · Food Handler Certification · Phi Theta Kappa Honor Society</p></section><footer><Link href="/">← Camilo Studio</Link><a href="#top">Back to top ↑</a></footer></Studio>}