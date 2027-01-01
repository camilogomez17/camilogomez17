export const metadata = {
  description: "Camilo Gomez’s programming roadmap and contact links.",
};

const roadmap = [
  ["foundations", ["Bash", "Git"], "#83d9ff"],
  ["web", ["HTML", "CSS", "JavaScript"], "#ffab87"],
  ["interfaces", ["React", "Next.js", "Tailwind CSS"], "#c3a3ff"],
  ["server", ["Node.js", "Express"], "#71dfc3"],
  ["languages", ["Python", "TypeScript"], "#ff9dbd"],
] as const;

export default function Home() {
  return (
    <div className="mx-auto flex min-h-svh max-w-[660px] flex-col justify-center py-12 text-[#eef1f6]">
      <h1 className="font-sans text-[clamp(2.5rem,8vw,5rem)] leading-tight font-semibold tracking-[-.065em]">
        Camilo Gomez
      </h1>
      <section aria-label="Technology roadmap" className="my-10 font-mono text-[clamp(.875rem,2.3vw,1.125rem)] leading-relaxed text-[#a1a9bc]">
        <h2>
          <span className="text-[#cb9bff]">const</span>{" "}
          <span className="text-[#f1f4fa]">roadmap</span>{" "}
          <span className="text-[#ff91ac]">=</span>{" "}
          <span className="text-[#ffd580]">{"{"}</span>
        </h2>
        <ol className="my-3 space-y-3 border-l border-[#303439] pl-4 sm:pl-7">
          {roadmap.map(([key, values, color]) => (
            <li key={key} className="flex flex-wrap gap-x-3">
              <span className="sm:w-[13ch]"><span style={{color}}>{key}</span>:</span>
              <span>
                <span className="text-[#ffd580]">[</span>
                {values.map((value, i) => (
                  <span key={value} className="inline-block">
                    <span className="whitespace-nowrap text-[#cef1be]">&quot;{value}&quot;</span>
                    {i < values.length - 1 && <span className="mr-[1ch]">,</span>}
                  </span>
                ))}
                <span className="text-[#ffd580]">]</span>,
              </span>
            </li>
          ))}
        </ol>
        <span className="text-[#ffd580]">{"}"}</span>;
      </section>
      <nav aria-label="Contact" className="-ml-2 flex gap-3 text-[#d1d6df]">
        <a href="https://github.com/camilogomez17" aria-label="Camilo Gomez on GitHub" title="GitHub"
          className="grid size-11 place-items-center rounded-lg hover:text-[#c3a3ff]">
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 018 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8Z"/>
          </svg>
        </a>
        <a href="mailto:jgomezval@icloud.com" aria-label="Email Camilo Gomez" title="Email"
          className="grid size-11 place-items-center rounded-lg hover:text-[#83d9ff]">
          <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
            <rect x="2" y="4.5" width="20" height="15" rx="2.5"/>
            <path d="m3 6 9 7 9-7"/>
          </svg>
        </a>
      </nav>
    </div>
  );
}
