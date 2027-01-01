import { profile } from "../profile";

export const metadata = { title: "About" };

export default function About() {
  return (
    <section className="min-h-[75svh] space-y-6 py-16">
      <h1 className="text-3xl font-bold">About</h1>
      <p>I’m {profile.name}, a web developer in New York City.</p>
      <p className="max-w-prose leading-relaxed text-neutral-300">
        I build websites with {profile.skills.join(", ")}. At The Marcy Lab School,
        I’m studying software engineering and learning how to build backends with Python.
      </p>
    </section>
  );
}
