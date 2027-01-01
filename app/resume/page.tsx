import Link from "next/link";
import Print from "../Print";
export const metadata = {title: "Résumé", alternates: {canonical: "/resume"}};
export default function Page(){
 return <section className="sheet">
  <small>c6m1lo / resume</small>
  <h1>Camilo Gomez</h1>
  <p>Web developer · New York, NY<br/>English and Spanish · <a href="mailto:jgomezval@icloud.com">jgomezval@icloud.com</a></p>
<article><h2>Front-end developer · 2026–present</h2><p>Build responsive sites for hospitality and local businesses using React, TypeScript and Next.js. Developed a bilingual booking flow that passes dates and guest counts to WhatsApp for Hotel BlueThree.</p></article>
<article><h2>Medical interpreter · Propio · 2024–2026</h2><p>Interpreted medical conversations between English and Spanish speakers, preserving meaning across languages.</p></article>
<article><h2>The Marcy Lab School · Software Engineering Fellowship</h2><p>Python, object-oriented programming, test design with pytest and collaborative development with Git.</p></article>
<Print/><Link href="/projects">Selected projects →</Link>
 </section>
}
