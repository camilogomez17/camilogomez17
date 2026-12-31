import { profile } from "./profile";
import Reveal from "./Reveal";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Web Developer",
  description: profile.description,
};

const { email } = profile;

const packages = [
  { price: 150, name: "Landing page", detail: "One page with your offer and a contact link." },
  { price: 250, name: "Business site", detail: "Up to three pages for your services, story and contact info." },
  { price: 500, name: "Custom site", detail: "Up to five pages with a gallery and an inquiry form." },
];

const panel = "relative flex min-h-dvh snap-start snap-always flex-col items-start justify-center pt-14 pb-24";
const heading = "text-[clamp(1.8rem,7vw,4.5rem)] leading-[1.1] font-bold tracking-[-0.06em]";
const cue = "absolute bottom-4 flex min-h-11 items-center gap-3 text-sm text-neutral-400 hover:text-white";

export default function HomePage() {
  return (
    <>
      <section id="intro"
        aria-labelledby="intro-name"
        className={`${panel} [font-variant-ligatures:none]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.jobTitle,
            url: profile.url,
            description: profile.description,
            email,
          }) }}
        />
        <h1
          id="intro-name"
          className="text-[min(12vw,7.5rem)] leading-[1.1] font-bold tracking-[-0.07em]"
        >
          <Reveal text={profile.name} delay={0} />
          <span
            aria-hidden="true"
            className="ml-[0.08em] inline-block h-[0.09em] w-[0.42em] bg-current motion-safe:animate-pulse motion-safe:[animation-duration:850ms] motion-safe:[animation-iteration-count:5] motion-safe:[animation-timing-function:step-end]"
          />
        </h1>
        <p className="mt-5 mb-10 text-[min(4.55vw,1.65rem)] leading-[1.55] tracking-[-0.035em]">
          <Reveal text="I build websites and web apps." delay={290} />
        </p>
        <a
          href={`mailto:${email}`}
          className="group inline-flex min-h-11 items-center gap-[0.65em] text-[min(4vw,1.1rem)] underline underline-offset-[0.32em] hover:decoration-2 focus-visible:decoration-2"
        >
          <Reveal text={email} delay={740} />
          <span
            aria-hidden="true"
            className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:translate-x-1 motion-safe:group-focus-visible:-translate-y-1"
          >
            ↗
          </span>
        </a>
        <a href="#community" className={cue}>01 / 04 · Discord ↓</a>
      </section>
      <section id="community" className={panel} aria-labelledby="community-title">
        <h2 id="community-title" className={heading}>Software Engineering<br />Discord</h2>
        <p className="mt-6 mb-9 max-w-xl text-lg leading-relaxed text-neutral-300">
          Bring a bug, share a project, or find someone to code with. Join my community of developers learning together.
        </p>
        <a href="https://discord.gg/tNZKV2GVR" target="_blank" rel="noopener noreferrer"
          className="bg-white px-5 py-3 font-bold text-black hover:bg-neutral-300">
          Join Discord ↗
        </a>
        <a href="#websites" className={cue}>02 / 04 · Website packages ↓</a>
      </section>
      <section id="websites" className={panel} aria-labelledby="websites-title">
        <h2 id="websites-title" className={heading}>Need a website?</h2>
        <p className="mt-4 mb-7 text-neutral-300">Choose a package to email me about your project.</p>
        <div className="w-full divide-y divide-neutral-700 border-y border-neutral-700">
          {packages.map(({ price, name, detail }) => (
            <a key={price}
              href={`mailto:${email}?subject=${encodeURIComponent(name + " inquiry — $" + price)}`}
              className="grid grid-cols-[auto_1fr_auto] items-center gap-3 py-5 hover:bg-neutral-900 focus-visible:bg-neutral-900 sm:gap-8 sm:py-7">
              <strong className="text-2xl tracking-tight sm:text-5xl">${price}</strong>
              <span>
                <strong className="sm:text-xl">{name}</strong>
                <span className="mt-1 block text-sm text-neutral-400">{detail}</span>
              </span>
              <span aria-hidden="true" className="text-xl">↗</span>
            </a>
          ))}
        </div>
        <a href="#guidebook" className={cue}>03 / 04 · Guidebook ↓</a>
      </section>
      <section id="guidebook" className={panel} aria-labelledby="guidebook-title">
        <div className="self-center py-[0.6em] text-[min(7.4vw,5svh,2.65rem)] [perspective:36em]">
          <div
            className="relative aspect-[17/22] w-[10em]"
            style={{ transformStyle: "preserve-3d", transform: "rotateX(12deg) rotateY(-24deg) rotateZ(-3deg)" }}
          >
            {/* Back board, binding and exposed paper edges */}
            <div aria-hidden="true" className="absolute inset-0 rounded-[0.12em] border border-neutral-500 bg-neutral-800"
              style={{ transform: "translateZ(-0.7em)" }} />
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[1.4em] bg-neutral-800"
              style={{ transform: "translateX(-50%) rotateY(-90deg)" }} />
            <div aria-hidden="true" className="absolute inset-y-[0.12em] right-[0.12em] w-[1.24em]"
              style={{
                transform: "translateX(50%) rotateY(90deg)",
                background: "linear-gradient(#0002, transparent 30%, #0003), repeating-linear-gradient(90deg, #e8e5da 0 2px, #c4c0b5 2px 3px)",
              }} />
            <div aria-hidden="true" className="absolute inset-x-[0.12em] bottom-[0.12em] h-[1.24em]"
              style={{
                transform: "translateY(50%) rotateX(-90deg)",
                background: "repeating-linear-gradient(#aaa79f 0 2px, #85827b 2px 3px)",
              }} />
            <div aria-hidden="true" className="absolute inset-y-0 right-0 w-[0.08em] bg-neutral-500"
              style={{ transform: "translateX(50%) rotateY(90deg) translateX(-0.66em)" }} />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[0.08em] bg-neutral-700"
              style={{ transform: "translateY(50%) rotateX(-90deg) translateY(-0.66em)" }} />
            <div
              className="absolute inset-0 rounded-[0.12em] border border-neutral-600 pt-[2em] pl-[1.25em]"
              style={{
                transform: "translateZ(0.7em)",
                background: "linear-gradient(90deg, #0007, #fff1 3%, transparent 6%, #0008 7%, #ffffff12 8%, transparent 9%), linear-gradient(135deg, #303034, #151517 65%, #101012)",
              }}
            >
              <h2 id="guidebook-title" className="text-[1.14em] leading-[1.16] font-bold tracking-[-0.06em]">
                Software<br />Engineering<br />Guidebook
              </h2>
              {/* TypeScript mark from devicons/devicon, icons/typescript/typescript-original.svg */}
              <svg className="mt-[0.9em] size-[1.45em]" role="img" aria-label="TypeScript" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
                <path fill="#fff" d="M22.67 47h99.67v73.67H22.67z"/>
                <path data-name="original" fill="#007acc" d="M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z"/>
              </svg>
            </div>
          </div>
        </div>
        <a href="#intro" className={cue}>04 / 04 · Back to top ↑</a>
      </section>
    </>
  );
}
