import type { Metadata, Viewport } from "next";
import { Anton, Cinzel, Pirata_One, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Intro from "@/components/intro/Intro";
import Navbar from "@/components/layout/Navbar";
import { captain } from "@/lib/data";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const pirate = Pirata_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pirate",
  display: "swap",
});

const marine = Cinzel({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-marine",
  display: "swap",
});

const sans = Space_Grotesk({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-sans",
  display: "swap",
});

const siteDescription =
  "The Grand Line portfolio of Brahim El Habchi: full stack developer from Morocco, trained at YouCode, building web applications with React and Laravel and exploring AI and machine learning with Python.";

export const metadata: Metadata = {
  metadataBase: new URL(captain.site),
  title: `${captain.name} — Full Stack Developer | AI & Machine Learning Enthusiast`,
  description: siteDescription,
  applicationName: "Brahim El Habchi — Grand Line Portfolio",
  authors: [{ name: captain.name, url: captain.github }],
  creator: captain.name,
  keywords: [
    "Brahim El Habchi",
    "Full Stack Developer",
    "AI",
    "Machine Learning",
    "React",
    "Laravel",
    "Python",
    "TensorFlow",
    "PyTorch",
    "Docker",
    "YouCode",
    "Morocco",
    "portfolio",
    "Grand Line portfolio",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: `${captain.name} — The Grand Line Portfolio`,
    description:
      "Set sail through real projects as islands, skills as Devil Fruits and a captain's log of full stack and AI work.",
    url: captain.site,
    siteName: "Brahim El Habchi — Grand Line Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/anime/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Anime illustration of Brahim El Habchi as a pirate captain on the deck of a ship at sunset, with a tall ship sailing toward the sun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${captain.name} — The Grand Line Portfolio`,
    description: "Full Stack Developer | AI & Machine Learning Enthusiast. Real projects, real skills, one pirate voyage.",
    images: ["/anime/og-cover.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#071a2b",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${captain.site}/#person`,
      name: captain.name,
      url: captain.site,
      image: `${captain.site}/anime/og-cover.jpg`,
      jobTitle: captain.role,
      description: siteDescription,
      email: `mailto:${captain.email}`,
      address: { "@type": "PostalAddress", addressCountry: "MA" },
      alumniOf: { "@type": "EducationalOrganization", name: captain.education },
      sameAs: [captain.github],
      knowsAbout: [
        "Full Stack Development",
        "React",
        "Vue.js",
        "Laravel",
        "Python",
        "Machine Learning",
        "Deep Learning",
        "TensorFlow",
        "PyTorch",
        "Docker",
      ],
      mainEntityOfPage: { "@id": `${captain.site}/#webpage` },
    },
    {
      "@type": "WebSite",
      "@id": `${captain.site}/#website`,
      url: captain.site,
      name: "Brahim El Habchi — Grand Line Portfolio",
      inLanguage: "en",
      publisher: { "@id": `${captain.site}/#person` },
    },
    {
      "@type": "WebPage",
      "@id": `${captain.site}/#webpage`,
      url: captain.site,
      name: `${captain.name} — The Grand Line Portfolio`,
      description: siteDescription,
      inLanguage: "en",
      isPartOf: { "@id": `${captain.site}/#website` },
      mainEntity: { "@id": `${captain.site}/#person` },
      primaryImageOfPage: `${captain.site}/anime/og-cover.jpg`,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${pirate.variable} ${marine.variable} ${sans.variable}`}>
      <head>
        {/* Stop browsers restoring a mid-page position under the intro curtain. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{history.scrollRestoration='manual';}catch(e){}",
          }}
        />
        {/* The intro curtain is server-rendered. Hide it before first paint when it must not play. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var s=false,d=document.documentElement;try{s=!!sessionStorage.getItem('grandline-voyage-seen');}catch(e){s=false;}try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)s=true;}catch(e){}if(s){d.classList.add('intro-skip');}else{d.classList.add('voyage-lock');}})();",
          }}
        />
        <noscript>
          <style>{".intro-curtain{display:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
        />
      </head>
      <body className="bg-ocean font-sans text-foam">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[500] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.2em] focus:text-ink"
        >
          Skip to content
        </a>

        <SmoothScroll>
          <Intro />
          <div className="grain-overlay" aria-hidden="true" />
          <Navbar />
          <main id="main">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}
