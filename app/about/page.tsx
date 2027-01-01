import Link from "next/link";

export const metadata = {title: "Camilo Gomez", alternates: {canonical: "/about"}};
export default function Page(){
 return <section className="sheet">
  <small>c6m1lo / about</small>
  <h1>Camilo Gomez</h1>
  <p>I’m a web developer in New York City and a software engineering fellow at The Marcy Lab School.</p>
<p>Before software, I worked in medical interpreting. A word that makes perfect sense to a clinician can leave a patient guessing. I think about that gap when I design a website. Can someone find a room, understand the price and ask a question in their own language?</p>
<article><h2>What I’m working on</h2><p>I build bilingual websites, study Python and write about the small programming ideas that finally click when I put them into a working application.</p>
<p>My Christian faith shapes how I approach that work. I want to serve people well, keep my word and use what I learn to teach others.</p></article>
<Link className="action" href="/resume">View résumé</Link><Link href="/projects">Explore projects →</Link>
 </section>
}
