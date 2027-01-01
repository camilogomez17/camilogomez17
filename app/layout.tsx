import "./globals.css";

export const metadata = {
  title: { absolute: "Camilo Gomez" },
  description: "Camilo Gomez’s programming portfolio, technology roadmap and selected projects.",
  alternates: {canonical: "https://c6m1lo.com/"}
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>
    <a className="sr-only focus:not-sr-only text-white" href="#content">Skip to content</a>
    <main id="content" className="mx-auto w-[90%] max-w-[780px]">{children}</main>
  </body></html>;
}
