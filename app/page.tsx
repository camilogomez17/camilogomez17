import Prompt from "./Prompt";
import Link from "next/link";

export const metadata = {
  title: { absolute: "Camilo Gomez" },
  description: "Camilo Gomez’s programming portfolio, technology roadmap and selected projects.",
  alternates: {canonical: "/"}
};

const stops = [
  ["Terminal", "Bash", "Git"],
  ["Web basics", "HTML", "CSS", "JavaScript"],
  ["Interfaces", "React", "Next.js", "Tailwind CSS"],
  ["Server & tools", "Node.js", "Express", "Python", "TypeScript"],
];
const work = [
  ["River Crown", "Next.js · TypeScript", "Rule a kingdom one decision at a time. See new homes rise, borders shift and your choices carry into the next reign.", "/river-crown", "Play"],
  ["Hotel BlueThree", "Next.js · Client work", "Compare rooms in English or Spanish, then send dates and guest counts to the hotel through WhatsApp.", "https://hotelbluethree.vercel.app", "Visit"],
  ["iProgram", "Interactive map", "Find a place to code in New York City by checking seating, outlets, restrooms and opening hours.", "/projects", ""],
  ["Rock Paper Scissors", "Python · pytest", "A command-line game that uses modular arithmetic to decide the winner and tracks results across rounds.", "https://github.com/camilogomez17/rock_paper_scissors", "Source"]
];
export default function Portfolio(){
 return <div id="terminal">
 <style>{`
 body:has(#terminal) :is(.site-header,#footer){display:none}
 body:has(#terminal){background:#090b0b}
 #content:has(#terminal){width:min(90%,780px);max-width:none;padding:0}
 #terminal{color:#e3e8e7;font:14px/1.7 ui-monospace,Menlo,Consolas,monospace;padding:clamp(32px,7vh,88px) 0}
 #terminal h1{font-family:inherit;font-size:clamp(32px,6vw,56px);font-weight:700;letter-spacing:-.065em;line-height:1.2;margin:0 0 32px}
 #terminal h2,#terminal form{font:inherit;color:#88e8b1;margin:28px 0 12px}
 #terminal h2:before{content:"~ $ ";color:#81948a}
 #terminal ol{padding:0;list-style:none}
 #terminal li{display:grid;grid-template-columns:34px 160px 1fr;margin:5px 0}
 #terminal li span,#terminal p,#terminal small{color:#a3afac;font-size:13px}
 #terminal article{border-top:1px solid #26302d;padding:12px 0}
 #terminal summary{cursor:pointer;display:flex;align-items:baseline;justify-content:space-between;gap:12px}
 #terminal summary::-webkit-details-marker{display:none}
 #terminal summary:before{content:"+";color:#88e8b1}
 #terminal details[open] summary:before{content:"−"}
 #terminal small{margin-left:auto;text-align:right}
 #terminal p{margin:8px 0 0 21px;max-width:62ch}
 #terminal a{color:#88e8b1;text-decoration:underline;text-underline-offset:4px}
 #terminal a:hover,#terminal summary:hover{color:white}
 #terminal form{display:flex;gap:10px;border-top:1px solid #26302d;padding-top:18px;margin-top:0}
 #terminal input{flex:1;min-width:0;background:transparent;color:white;caret-color:#88e8b1;font:inherit}
 #terminal input::placeholder{color:#929d99}
 #terminal output{display:block;white-space:pre-line}
 #terminal .links{display:flex;gap:24px;margin-top:26px}
 @media(max-width:570px){#terminal li{grid-template-columns:30px 1fr;margin:12px 0}#terminal li span:last-child{grid-column:2}#terminal small{font-size:11px}#terminal summary{gap:8px}}
 `}</style>
 <h1>Camilo Gomez</h1>
 <h2 id="skills">cat roadmap.txt</h2>
 <ol>{stops.map(([title,...items],i)=><li key={title}><span>0{i+1}</span>{title}<span>{items.join(" · ")}</span></li>)}</ol>
 <h2 id="projects">ls projects/</h2>
 {work.map(([name,tech,desc,url,label])=><article key={name}>
 <details><summary>{name}<small>{tech}</small></summary>
 <p>{desc} <Link href={url}>{label||"Projects"} ↗</Link></p></details></article>)}
 <Prompt/>
 <div className="links"><a href="https://github.com/camilogomez17">GitHub</a><a href="mailto:jgomezval@icloud.com">Email</a><Link href="/projects">All projects</Link></div>
 </div>
}
