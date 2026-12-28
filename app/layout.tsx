import "./globals.css";


const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.c6m1lo.com";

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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9659879669905345"
          crossOrigin="anonymous"
        ></script>
      </head>
      <body className="bg-black text-white font-['JetBrains_Mono',monospace]">
        <main className="mx-auto w-[88%] max-w-[860px]">{children}</main>
      </body>
    </html>
  );
}
