import Link from "next/link";
import { profile } from "./profile";
import "./globals.css";
import { JetBrains_Mono } from "next/font/google";

const mono = JetBrains_Mono({ subsets: ["latin"], display: "swap" });
const SITE_URL = "https://c6m1lo.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "c6m1lo.com",
    template: "%s | Camilo Gomez",
  },
  description:
    "Camilo Gomez is a software engineering student building web applications with TypeScript, React, and Next.js while learning Python for backend development.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  keywords: ["Camilo Gomez", "software engineering", "TypeScript", "React", "Python"],
  openGraph: {
    title: "Camilo Gomez — Software Engineering",
    description:
      "Software engineering portfolio for Camilo Gomez.",
    url: SITE_URL,
    siteName: "c6m1lo",
    images: [
      {
        url: `${SITE_URL}/sistineChapel.jpg`,
        width: 1200,
        height: 630,
        alt: "c6m1lo — Sistine Chapel",
      },
    ],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/markdown" href="/index.md" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9659879669905345"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className={`text-white ${mono.className}`}>
        <a className="skip" href="#content">Skip to content</a>
        <header className="site-header">
          <nav aria-label="Main">
            <span className="brand">c6m1lo<span aria-hidden="true">_</span></span>
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/resume">Résumé</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>
        <main id="content" tabIndex={-1} className="mx-auto w-[88%] max-w-[1060px]">{children}</main>
        <footer id="footer">
          <div className="footer-inner">
            <div>
              <strong>{profile.name}</strong>
              <p>Web developer · New York, NY</p><p>© {new Date().getFullYear()} {profile.name}</p>
            </div>
            <nav aria-label="Explore">
              <h2>Explore</h2>
              <Link href="/#intro">Home ↑</Link>
              <Link href="/#community">Discord</Link>
              <Link href="/library">Library</Link>
              <Link href="/arcade">Arcade</Link>
              <Link href="/resume">Résumé</Link>
            </nav>
            <nav aria-label="Connect">
              <h2>Connect</h2>
              <Link href="/services">Services</Link>
              <Link href="/contact">Contact</Link>
              <a href="https://github.com/camilogomez17">GitHub ↗</a>
              <a href={`mailto:${profile.email}`}>Email ↗</a>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
