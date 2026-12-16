import Reveal from "./Reveal";
import styles from "./intro.module.css";

export const metadata = {
  title: "Web Developer",
  description: "Camilo Gomez builds websites and web apps in New York City.",
};

export const viewport = { themeColor: "#ffffff" };

const email = "jgomezval@icloud.com";

export default function HomePage() {
  return (
    <section className={styles.intro} aria-labelledby="intro-name">
      <h1 id="intro-name"><Reveal text="Camilo Gomez" delay={0} /></h1>
      <p><Reveal text="I build websites and web apps." delay={290} /></p>
      <a href={`mailto:${email}`}>
        <Reveal text={email} delay={740} />
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
