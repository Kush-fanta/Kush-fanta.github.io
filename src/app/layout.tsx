import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { Nav } from "@/components/nav/Nav";
import { CommandPalette } from "@/components/nav/CommandPalette";
import { SmoothScroll } from "@/components/nav/SmoothScroll";
import { Footer } from "@/components/sections/Footer";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });

const description =
  "Kushagra Vyas — Software Engineer building agentic AI: multi-agent pipelines, RAG and text-to-SQL agents, and the full-stack products around them.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} — Software Engineer · AI/ML`, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  keywords: ["Kushagra Vyas", "AI engineer", "LangGraph", "RAG", "agentic AI", "portfolio", "IIIT Nagpur"],
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title: `${profile.name} — Software Engineer · AI/ML`,
    description,
    siteName: profile.name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${profile.name} — Software Engineer · AI/ML` }],
  },
  twitter: { card: "summary_large_image", title: profile.name, description, images: ["/og.png"] },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#070a0f", colorScheme: "dark" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  jobTitle: "Software Engineer",
  worksFor: { "@type": "Organization", name: "Kamakhya Analytics" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Information Technology, Nagpur" },
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-green focus:px-3 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <CommandPalette />
      </body>
    </html>
  );
}
