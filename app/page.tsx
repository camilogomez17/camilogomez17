import DiscordSwipe from "./DiscordSwipe";
import { profile } from "./profile";
import Reveal from "./Reveal";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Web Developer",
  description: profile.description,
};

const { email } = profile;

export default function HomePage() {
  return (
    <section
      aria-labelledby="intro-name"
      className="relative flex min-h-svh flex-col items-start justify-center py-24 [font-variant-ligatures:none]"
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
      <DiscordSwipe />
    </section>
  );
}
