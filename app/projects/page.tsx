import Link from "next/link";

export const metadata = {title: "Selected work", alternates: {canonical: "/projects"}};
export default function Page(){
 return <section className="sheet">
  <small>c6m1lo / projects</small>
  <h1>Selected work</h1>
  <small>01 / Hospitality · Next.js</small><h2>Hotel BlueThree</h2><p>Guests need to compare rooms and ask about availability without retyping their plans. I built English and Spanish room galleries and a date picker that carries the stay details into a WhatsApp inquiry. Hotel staff can confirm availability directly.</p><a href="https://hotelbluethree.vercel.app">Visit the hotel ↗</a>
<article><small>02 / Maps · New York City</small><h2>iProgram</h2><p>When I need a place to code, a map pin only answers one question. I built a map around the others. Is there seating? Can I charge my laptop? Is there a bathroom? The listings bring those details together with opening hours.</p></article>
<article><small>03 / Python · Testing</small><h2>Rock Paper Scissors</h2><p>I replaced a list of win conditions with one calculation. Numbering the three moves in order lets the remainder of their difference decide each round.</p><a href="https://github.com/camilogomez17/rock_paper_scissors">Python source ↗</a><Link href="/arcade">Play the browser edition →</Link></article>
<Link className="action" href="/contact">Discuss a project</Link><a href="https://github.com/camilogomez17">GitHub ↗</a>
 </section>
}
