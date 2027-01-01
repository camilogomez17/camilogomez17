import Link from "next/link";
import { profile } from "./profile";
import Reveal from "./Reveal";

export const metadata = {
  alternates: { canonical: "/" },
  title: "Web Developer",
  description: profile.description,
};

const { email } = profile;

const panel = "relative flex min-h-dvh snap-start snap-always flex-col items-start justify-center pt-14 pb-24";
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
        <style>{`
          .crt {
            width: min(100%, 72svh, 44rem);
            align-self: center;
            container-type: inline-size;
          }
          .crt-case {
            padding: 5% 5% 0;
            border-radius: 4% 4% 3% 3% / 5%;
            background: linear-gradient(135deg,#eeeadd,#c8c4b7 60%,#aba79e);
            box-shadow: inset 3px 3px 4px #fff9, inset -4px -5px 5px #514e47aa;
          }
          .crt-glass {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            aspect-ratio: 4/3;
            border-radius: 6% / 8%;
            background: #008080;
            display: grid;
            place-items: center;
            color: #f3fff9;
            text-shadow: 0 0 4px #aaffee73, 1px 0 #ff505050, -1px 0 #47afff60;
          }
          .crt-glass::after, .crt-glass::before, .crt-snow {
            content: "";
            position: absolute;
            inset: 0;
            z-index: 3;
            pointer-events: none;
          }
          .crt-glass::after {
            background: repeating-linear-gradient(#0000 0 2px,#0003 2px 3px),
              repeating-linear-gradient(90deg,#ff000009 0 1px,#00ff0009 1px 2px,#0000ff09 2px 3px),
              radial-gradient(ellipse at 35% 0%,#fff2,transparent 48%);
            box-shadow: inset 0 0 4cqw #000b, inset 0 0 1cqw #000;
          }
          .crt-glass::before, .crt-snow { display: none }
          .crt-window {
            width: 88%;
            background: #090b10;
            border: .7cqw outset #dedede;
            box-shadow: 1cqw 1cqw #003b3b80;
          }
          .crt-title {
            background: linear-gradient(90deg,#000080,#1084d0);
            padding: .5cqw 1cqw;
            font: bold 2.8cqw/1.2 Arial,sans-serif;
            display: flex;
            align-items: center;
            gap: .45cqw;
          }
          .crt-title i {
            width: 3.4cqw;
            background: silver;
            border: 1px outset white;
            text-align: center;
            color: black;
            font: bold 2.4cqw/1 Arial,sans-serif;
          }
          .crt-controls {
            height: 10cqw;
            display: flex;
            align-items: center;
            gap: 2cqw;
            color: #46433c;
            font: bold italic 2.6cqw Arial,sans-serif;
            letter-spacing: -.06em;
          }
          .crt-controls::after {
            content: "";
            width: 6cqw;
            height: 3.5cqw;
            background: #c9c5b8;
            border-radius: .6cqw;
            box-shadow: inset 1px 1px white, 1px 2px 2px #554f47;
          }
          @media (prefers-reduced-motion: no-preference) {
            .crt-snow {
              display: block;
              inset: -25%;
              width: 150%;
              height: 150%;
              z-index: 2;
              background: #777;
              animation: crt-noise 160ms steps(2) 5, crt-boot 800ms forwards;
            }
            .crt-glass::before {
              display: block;
              background: linear-gradient(transparent 40%, #eefaff0d 50%, transparent 60%);
              animation: crt-scan 5s linear infinite;
            }
          }
          .crt-glass:focus-within .crt-snow { display: none }
          @keyframes crt-noise {
            0% { transform: translate(-12%,8%) }
            33% { transform: translate(10%,-10%) }
            66% { transform: translate(-6%,-12%) }
            100% { transform: translate(12%,9%) }
          }
          @keyframes crt-boot {
            0%,75% { opacity: 1 }
            100% { opacity: 0; visibility: hidden }
          }
          @keyframes crt-scan {
            from { transform: translateY(-65%) }
            to { transform: translateY(65%) }
          }
        `}</style>
        <div className="crt">
          <div className="crt-case">
            <div className="rounded-[6%] bg-linear-to-br from-[#59574f] via-[#89867c] to-[#faf7eb] p-[1.6cqw]">
              <div className="crt-glass">
                <div className="crt-window">
                  <div className="crt-title" aria-hidden="true">
                    <span className="mr-auto">C:\WINDOWS\COMMAND.COM</span>
                    <i>_</i><i>□</i><i>×</i>
                  </div>
                  <div className="px-[4cqw] py-[3cqw]">
                    <h1 id="intro-name" className="text-[8.5cqw] leading-tight font-bold tracking-[-0.065em]">
                      <Reveal text={profile.name} delay={800} />
                      <span aria-hidden="true" className="motion-safe:animate-pulse">_</span>
                    </h1>
                    <p className="mt-[2cqw] text-[3.6cqw] tracking-tight">
                      <Reveal text="I build websites and web apps." delay={1090} />
                    </p>
                    <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-[1cqw] text-[4cqw] underline underline-offset-4 hover:text-white">
                      <Reveal text={email} delay={1540} />
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
                <svg aria-hidden="true" className="crt-snow" viewBox="0 0 640 480" preserveAspectRatio="none">
                  <filter id="tv-static" colorInterpolationFilters="sRGB">
                    <feTurbulence type="fractalNoise" baseFrequency=".48" seed="98" />
                    <feColorMatrix values="3 0 0 0 -1  3 0 0 0 -1  3 0 0 0 -1  0 0 0 0 1" />
                  </filter>
                  <rect width="640" height="480" filter="url(#tv-static)" />
                </svg>
              </div>
            </div>
            <div className="crt-controls" aria-hidden="true">
              c6m1lo <span className="mr-auto h-[2.6cqw] w-[20cqw] bg-[repeating-linear-gradient(90deg,#534f49_0_0.35cqw,transparent_0.35cqw_1cqw)]" />
              <span className="size-[1.3cqw] rounded-full bg-lime-400 shadow-[0_0_5px_#9f0]" />
            </div>
          </div>
          <div aria-hidden="true" className="mx-auto h-[4cqw] w-[48%] bg-linear-to-b from-[#555149] to-[#b1aca0]" />
          <div aria-hidden="true" className="mx-auto h-[4cqw] w-[65%] rounded-t-[50%] bg-linear-to-b from-[#d7d3c7] to-[#88857c]" />
        </div>
        <nav className="launcher" aria-label="Shortcuts">
          <Link href="/projects">Projects</Link><Link href="/library">Library</Link>
          <Link href="/arcade">Arcade</Link><Link href="/services">Services</Link>
        </nav>
        <a href="#community" className={cue}>01 / 02 · Discord ↓</a>
      </section>
      <section id="community" className={panel} aria-labelledby="community-title">
        <svg aria-hidden="true" className="absolute size-0">
          <defs>
            <filter id="water" x="-15%" y="-40%" width="130%" height="180%" colorInterpolationFilters="sRGB">
              <feTurbulence type="fractalNoise" baseFrequency="0.009 0.036" numOctaves="2" seed="7" result="noise" />
              <feOffset in="noise" result="waves">
                <animate attributeName="dy" values="-40;40;-40" dur="7s" repeatCount="indefinite"
                  calcMode="spline" keyTimes="0;0.5;1" keySplines=".42 0 .58 1;.42 0 .58 1" />
              </feOffset>
              <feDisplacementMap in="SourceGraphic" in2="waves" scale="28" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
        </svg>
        <div className="relative isolate flex w-full flex-col items-center text-center discord-art">
          <div aria-hidden="true" className="discord-rings absolute inset-0 -z-10"
            style={{
              background: "repeating-radial-gradient(ellipse 50% 32% at 50% 44%, transparent 0 12%, #838eff40 13%, transparent 15% 23%), radial-gradient(ellipse at 50% 44%, #5865f266, transparent 70%)",
              maskImage: "radial-gradient(ellipse, black 20%, transparent 72%)",
            }} />
          {/* Discord mark from Simple Icons */}
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-[min(48vw,30svh,17rem)] fill-white">
            <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>
          </svg>
          <h2 id="community-title" className="text-[clamp(1.35rem,5vw,3.25rem)] font-bold leading-tight tracking-tight">
            Software Engineering<br />Discord
          </h2>
        </div>
        <p className="mt-5 mb-7 max-w-lg self-center text-center text-neutral-300">
          Share a project, work through a bug, or find someone to code with.
        </p>
        <a href="https://discord.gg/tNZKV2GVR" target="_blank" rel="noopener noreferrer"
          className="relative self-center rounded-full bg-[#5865f2] px-6 py-3 font-bold text-white hover:bg-[#4752c4]">
          Join Discord ↗
        </a>
        <a href="#intro" className={cue}>02 / 02 · Back to top ↑</a>
      </section>
    </>
  );
}
