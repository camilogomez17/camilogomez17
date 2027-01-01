import Link from "next/link";

const projects = [
 ["Hotel BlueThree", "Hospitality", "Guests can compare rooms in English or Spanish and send their dates and guest count straight to the hotel through WhatsApp.", "https://hotelbluethree.vercel.app", "Visit site"],
 ["Medical transcription & translation", "Language tools", "A workspace for transcribing clinical conversations, translating medical terminology and exporting the text."],
 ["Household planner", "Productivity", "A shared calendar connects meal plans, grocery inventory and chores so household members can see what needs doing."],
 ["iProgram", "NYC map", "A map of places to code in New York, with practical details like seating, power outlets, restrooms and opening hours."],
 ["Noise Gate", "Audio", "An audio processor that quiets low-level background noise between louder sounds."],
 ["Rock Paper Scissors", "Python & TypeScript", "A game built around modular arithmetic, with a playable first-to-five browser edition.", "/arcade", "Play game"]
];

export function Work({limit}:{limit?:number}){
 return <>{projects.slice(0,limit).map(([name,category,summary,url,label])=>
 <article key={name}><small>{category}</small><h3>{name}</h3><p>{summary}</p>
 {url && <Link href={url}>{label} ↗</Link>}
 {name==="Rock Paper Scissors" && <a href="https://github.com/camilogomez17/rock_paper_scissors">Python source ↗</a>}
 </article>)}</>
}

const jobs=[
 ["Sep 2026 – Present","Independent front-end developer","I build responsive, multilingual websites and handle everything from the first client brief through testing, DNS and deployment."],
 ["Feb – Aug 2026","Spanish data annotation specialist · Uber AI Solutions","Reviewed Spanish-language training data for meaning, context and consistency."],
 ["Jun – Aug 2025","Clinical NLP annotation specialist · Centific","Annotated clinical text using medical terminology and the surrounding context to identify meaning."],
 ["Aug 2024 – Jan 2026","Medical interpreter · Propio Language Services","Interpreted between English and Spanish for patients and healthcare providers."],
 ["Jan – Jul 2024","Certified medical interpreter · Kelly Services","Provided remote interpretation during clinical consultations."]
];
export function Experience({limit}:{limit?:number}){
 return <>{jobs.slice(0,limit).map(([date,role,summary])=><article key={role}><small>{date}</small><h3>{role}</h3><p>{summary}</p></article>)}</>
}