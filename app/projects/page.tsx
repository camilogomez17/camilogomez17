import {Work} from "../Work";
import Link from "next/link";
export const metadata={title:"Projects",alternates:{canonical:"/projects"}};
export default function Projects(){
 return <div className="sheet"><small>Client & personal work</small><h1>Projects</h1>
 <Work/><a href="https://github.com/camilogomez17">More on GitHub ↗</a><Link href="/contact">Discuss a project →</Link></div>
}