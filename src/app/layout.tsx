import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/projects";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description:
    "Personal portfolio of Ayush Prajapat, a Computer Science (AI) student building AI agents, RAG pipelines, backend services, and full-stack software.",
  keywords: [
    "Ayush Prajapat",
    "AI Agent Developer",
    "Generative AI",
    "RAG",
    "LangGraph",
    "FastAPI",
    "Next.js",
    "Full-Stack Developer",
    "Vadodara",
  ],
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description:
      "AI Agents, Generative AI & RAG systems, backend APIs, and full-stack web applications.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
