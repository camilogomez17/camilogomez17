export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section className="min-h-[75svh] py-16">
      <h1 className="mb-8 text-3xl font-bold">Projects</h1>
      <ul className="divide-y divide-neutral-800">
        <li className="py-5">
          <a className="underline underline-offset-4" href="https://hotelbluethree.vercel.app">Hotel BlueThree ↗</a>
          <p className="mt-3 text-neutral-300">A bilingual hotel website with room galleries and booking inquiries through WhatsApp.</p>
        </li>
        <li className="py-5">
          <a className="underline underline-offset-4" href="https://github.com/camilogomez17/rock_paper_scissors">Rock Paper Scissors ↗</a>
          <p className="mt-3 text-neutral-300">A Python game that tracks wins, losses and draws across rounds.</p>
        </li>
      </ul>
      <a className="mt-6 inline-block underline underline-offset-4" href="https://github.com/camilogomez17?tab=repositories">More on GitHub ↗</a>
    </section>
  );
}
