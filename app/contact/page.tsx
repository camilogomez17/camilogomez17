import { profile } from "../profile";
import Link from "next/link";
import Inquiry from "./Inquiry";
export const metadata={title:"Contact",alternates:{canonical:"/contact"}};
export default async function Contact({searchParams}:{searchParams:Promise<{service?:string}>}){
 const {service}=await searchParams;
 return <section className="sheet"><small>c6m1lo / contact</small><h1>Get in touch</h1>
 <p>Write to <a href={"mailto:"+profile.email}>{profile.email}</a> or prepare a draft below. You’ll review and send it in your email app.</p>
 <Inquiry key={service} initial={Number(service)}/>
 <Link href="/services">Compare services →</Link></section>
}