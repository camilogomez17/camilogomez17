import Link from "next/link";
import {profile} from "./profile";
import {Work,Experience} from "./Work";

export const metadata={title:"Front-end Developer",alternates:{canonical:"/"}};
export default function Home(){
 return <div className="portfolio" id="intro">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:profile.name,url:profile.url,jobTitle:profile.jobTitle})}}/>
 <div className="identity">
 <small>New York, NY</small>
 <h1>Camilo <br/>Gomez<span>.</span></h1>
 <h2>Front-end developer</h2>
 <p>I build bilingual websites and tools for everyday tasks. I’m studying software engineering at The Marcy Lab School.</p>
 <Link className="action" href="/resume">View résumé →</Link>
 <div><a href="https://github.com/camilogomez17">GitHub ↗</a><Link href="/contact">Contact →</Link></div>
 </div>
 <div className="feed">
 <section><h2>About me</h2><p>As a medical interpreter, I learned to listen for the question behind the words. Now I use that habit to design software. For a hotel guest, the important question might be as simple as “Can I book this room for four?”</p><Link href="/about">More about me →</Link></section>
 <section><h2>Selected projects</h2><Work limit={3}/><Link href="/projects">All projects →</Link></section>
 <section><h2>Experience</h2><Experience limit={2}/><Link href="/resume">Full résumé →</Link></section>
 <section id="community"><h2>Learn with me</h2><p>Read my Python notes or bring a coding question to the software engineering community.</p><Link href="/library">Field notes →</Link><a href="https://discord.gg/tNZKV2GVR">Join Discord ↗</a></section>
 </div></div>
}