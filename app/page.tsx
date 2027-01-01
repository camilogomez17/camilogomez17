import Link from "next/link";
import Image from "next/image";
import Studio from "./Studio";
export const metadata={title:"Camilo Studio",description:"Web design and development for local businesses in New York City. Websites in English and Spanish.",alternates:{canonical:"/"}};
export default function Home(){return <Studio>
<nav id="top"><a className="brand" href="#top"><span className="mark"></span>Camilo Studio</a><div className="row"><a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><Link href="/resume">Résumé</Link></div><a className="btn" href="#contact">Let’s talk <span>↗</span></a></nav>
<header><div><small>Available for new projects</small><h1>Websites built<br/>for business.</h1><p>New York web design and development studio helping local businesses turn visits into bookings and inquiries.</p><div className="row"><a className="btn" href="#contact">Start a project <span>↗</span></a><a href="#work">View work　↓</a></div></div><Image src="/silver-form.jpg" width={1080} height={1080} alt="" priority unoptimized/></header>
<div className="paper"><section id="work"><h2>Selected work</h2>
<article><div><h3>Hotel BlueThree</h3><p>A bilingual hotel website where guests can compare rooms and request a stay through WhatsApp.</p></div><a href="https://hotelbluethree.vercel.app">Visit site ↗</a></article>
<article><div><h3>Calle 82 Nails &amp; Beauty Spa</h3><p>A mobile service menu with direct links for appointments, directions and calls to the salon.</p></div></article>
<article><div><h3>Golden Tree Jewelry</h3><p>A product gallery that keeps jewelry in view as shoppers swipe through portrait photos.</p></div></article></section></div>
<section id="services"><h2>Services</h2>
<details><summary>Website design</summary><p>We map out what customers need to know, then design the pages around their next step, from checking a menu to booking a room.</p></details>
<details><summary>Web development</summary><p>We build responsive pages, connect booking and contact tools, and test the experience across screen sizes before launch.</p></details>
<details><summary>Redesigns &amp; ongoing care</summary><p>Already have a site? We can simplify navigation, fix mobile layouts and keep your services and photos current.</p></details></section>
<div className="paper"><section id="about"><h2>Behind the studio</h2><p>I’m Camilo Gomez, a web developer based in New York City. I work directly with business owners to build websites in English and Spanish.</p><a href="#contact">Work with me ↓</a>　<Link href="/resume">Read résumé ↗</Link></section></div>
<section id="contact"><h2>Let’s talk about your project.</h2><p>Tell me about your business, what you’d like your site to do and when you’d like to launch.</p><a href="mailto:jgomezval@icloud.com?subject=Website%20project">jgomezval@icloud.com ↗</a></section>
<section className="more"><Link href="/resume">Résumé ↗</Link><Link href="/projects">Projects ↗</Link><Link href="/library">Library ↗</Link><Link href="/arcade">Arcade ↗</Link></section><footer>© 2027 Camilo Studio<a href="#services">Services</a><a href="#about">About</a><a href="#top">Back to top ↑</a></footer></Studio>}