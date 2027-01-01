import Link from "next/link";

export const metadata = {title: "Website services", alternates: {canonical: "/services"}};
export default function Page(){
 return <section className="sheet">
  <small>c6m1lo / services</small>
  <h1>Website services</h1>
  <p>I build websites for independent businesses in English and Spanish. Choose a starting point to prepare a quote request.</p>
{["Landing page","Business website","Bilingual website"].map((name,i)=><article key={name}><h2>{name}</h2><p>{["One focused page with your offer, hours and a clear way to get in touch.","A multi-page site with services, galleries, location and a booking or inquiry flow.","English and Spanish pages with a language switcher and localized calls to action."][i]}</p><Link href={"/contact?service="+i}>Request a quote →</Link></article>)}
<Link href="/projects">See examples →</Link>
 </section>
}
