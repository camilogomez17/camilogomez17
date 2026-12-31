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
        <a href="#community" className={cue}>01 / 03 · Discord ↓</a>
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
        <a href="#websites" className={cue}>02 / 03 · Website packages ↓</a>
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
        <a href="#intro" className={cue}>03 / 03 · Back to top ↑</a>
      </section>
    </>
  );
}
