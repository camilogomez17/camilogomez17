import {Experience} from "../Work";
import Link from "next/link";
export const metadata={title:"Résumé",alternates:{canonical:"/resume"}};
export default function Resume(){
 return <div className="sheet"><small>Résumé · New York, NY</small><h1>Juan Camilo Gomez Valencia</h1>
 <p>Front-end developer · English and Spanish</p>
 <a className="action" href="/Camilo_Gomez_Master_Resume.pdf" download>Download résumé (PDF) ↓</a>
 <a href="mailto:jgomezval@icloud.com">jgomezval@icloud.com</a>
 <h2>Selected experience</h2><Experience/>
 <h2>Education</h2><p>The Marcy Lab School · Software Engineering Fellowship · Sep 2026 – 2027 (expected)</p>
 <h2>Tools and languages</h2><p>TypeScript, JavaScript, Python, HTML, CSS, React, Next.js, Node.js, Tailwind CSS, Git and Vercel.</p>
 <Link href="/projects">View projects →</Link></div>
}