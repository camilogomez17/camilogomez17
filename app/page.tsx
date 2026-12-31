import Guidebook from "./Guidebook";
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
function Cash({ price }: { price: number }) {
  const bills = Array.from({ length: Math.ceil(price / 100) }, (_, i) =>
    Math.min(100, price - i * 100)
  );

  return (
    <svg aria-hidden="true" viewBox="0 0 180 122" className="w-full drop-shadow-lg motion-safe:transition-transform group-hover:-rotate-3 group-focus-visible:-rotate-3">
      {bills.map((value, i) => {
        const offset = i - (bills.length - 1) / 2;
        return (
          <g key={i} transform={`translate(${22 + offset * 5} ${32 + offset * 12}) rotate(${offset * 5 - 4} 68 29)`}
            fill={value === 50 ? "#733c2a" : "#194337"} fontFamily="Georgia, serif" fontWeight="bold">
            <rect y="3" width="136" height="58" fill="#050b08" opacity=".6" />
            <rect width="136" height="58" fill={value === 50 ? "#efcfaa" : "#cdd5b7"} stroke="#514932" />
            <rect x="4" y="4" width="128" height="50" fill="none" stroke="currentColor" strokeWidth="2" className="text-black/50" />
            <path d="M9 19H127 M9 39H127" stroke="#302c20" strokeDasharray="1 2" />
            <ellipse cx="68" cy="29" rx="20" ry="23" />
            <text x="68" y="38" textAnchor="middle" fontSize="28" fill="#fff1cb">$</text>
            <text x="8" y="16" fontSize="12">{value}</text>
            <text x="128" y="50" textAnchor="end" fontSize="12">{value}</text>
          </g>
        );
      })}
    </svg>
  );
}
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
            width: min(100%, 86svh, 44rem);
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
        <a href="#community" className={cue}>01 / 04 · Discord ↓</a>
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
        <div className="relative isolate flex w-full flex-col items-center text-center motion-safe:[filter:url(#water)]">
          <div aria-hidden="true" className="absolute inset-0 -z-10"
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
        <a href="#websites" className={cue}>02 / 04 · Website packages ↓</a>
      </section>
      <section id="websites" className={panel} aria-labelledby="websites-title">
        <div className="w-full text-[#ffda87]">
          <h2 id="websites-title" className="text-center font-serif text-[clamp(1.75rem,7.7vw,4.9rem)] leading-none font-black italic tracking-tighter uppercase [text-shadow:2px_3px_0_#8a2715]">
            Need a website?
          </h2>
          <p className="my-5 text-center text-sm text-[#ecdcc2]">Pick a deal to email me about your site.</p>
          <div className="rounded-[2rem] border border-[#865033] p-2 sm:p-4"
            style={{ background: "repeating-linear-gradient(5deg, #ffffff08 0 1px, transparent 2px 6px), linear-gradient(115deg,#32180f,#774026 34%,#31170e 72%,#58301b)" }}>
            <table aria-labelledby="websites-title" className="w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-3xl border-2 border-[#b38448] text-left"
              style={{ background: "radial-gradient(ellipse at center, #214337, #091a15 90%)" }}>
              <tbody>
                {packages.map(({ price, name, detail }) => (
                  <tr key={price} className="[&:not(:last-child)_td]:border-b [&_td]:border-[#d9b77155]">
                    <td className="p-0">
                      <a href={`mailto:${email}?subject=${encodeURIComponent(name + " inquiry — $" + price)}`}
                        className="group relative isolate grid grid-cols-[28%_1fr] items-center gap-x-3 px-3 py-4 focus-visible:outline-2 focus-visible:-outline-offset-4 sm:grid-cols-[21%_1fr_auto] sm:gap-x-6 sm:px-7">
                        <span aria-hidden="true" className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100 motion-safe:transition-opacity motion-safe:duration-300"
                          style={{ background: "radial-gradient(ellipse 65% 115% at 38% 35%, #ffcf664f, #ffbf3920 55%, #0007)" }} />
                        <span className="row-span-2 sm:row-span-1"><Cash price={price} /></span>
                        <strong className="font-serif text-2xl font-black italic tracking-tight text-[#ffcb4a] sm:col-start-3 sm:row-start-1 sm:text-5xl">
                          ${price} <span aria-hidden="true" className="text-base">↗</span>
                        </strong>
                        <span className="sm:col-start-2 sm:row-start-1">
                          <strong className="text-sm font-bold uppercase sm:text-lg">{name}</strong>
                          <span className="mt-1 block text-xs leading-relaxed text-[#ede7d4] sm:text-sm">{detail}</span>
                        </span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <a href="#guidebook" className={cue}>03 / 04 · Guidebook ↓</a>
      </section>
      <section id="guidebook" className={panel} aria-labelledby="guidebook-title">
        <h2 id="guidebook-title" className="sr-only">Software Engineering Guidebook</h2>
        <Guidebook>
          <div className="mx-auto py-[0.6em] text-[min(7.4vw,5svh,2.65rem)] [perspective:36em]">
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
                <div className="text-[1.14em] leading-[1.16] font-bold tracking-[-0.06em]">
                  Software<br />Engineering<br />Guidebook
                </div>
                {/* TypeScript mark from devicons/devicon, icons/typescript/typescript-original.svg */}
                <svg className="mt-[0.9em] size-[1.45em]" role="img" aria-label="TypeScript" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
                  <path fill="#fff" d="M22.67 47h99.67v73.67H22.67z"/>
                  <path data-name="original" fill="#007acc" d="M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z"/>
                </svg>
              </div>
            </div>
          </div>
        </Guidebook>
        <a href="#intro" className={cue}>04 / 04 · Back to top ↑</a>
      </section>
    </>
  );
}
