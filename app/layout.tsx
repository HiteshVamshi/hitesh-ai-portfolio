import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hiteshvamshi.ai"),
  title: {
    default: "Hitesh Vamshi | Senior Data Scientist & AI Engineer",
    template: "%s | Hitesh Vamshi"
  },
  description:
    "Recruiter-facing AI/ML portfolio for Hitesh Vamshi, Senior Data Scientist and AI Engineer building search, personalization, knowledge tracing, and LLM/RAG systems for EdTech.",
  openGraph: {
    title: "Hitesh Vamshi | AI Systems for Personalized Learning",
    description:
      "Production EdTech AI across search, ranking, knowledge tracing, adaptive learning, RAG, LLMs, and learning analytics.",
    url: "https://hiteshvamshi.ai",
    siteName: "Hitesh Vamshi Portfolio",
    images: ["/og-image.svg"],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Hitesh Vamshi | Senior Data Scientist & AI Engineer",
    description:
      "AI/ML portfolio focused on production EdTech systems, search, personalization, and LLM/RAG."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
