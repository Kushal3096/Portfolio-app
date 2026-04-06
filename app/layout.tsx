import type { Metadata } from "next";
import { Inter, JetBrains_Mono, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });
const dmSerif = DM_Serif_Display({ variable: "--font-dm-serif", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Kushal Sai Vema — Software Engineer",
  description:
    "Software Engineer specializing in Full-Stack, Cloud Infrastructure, and DevOps. Open to full-stack and infrastructure roles.",
  keywords: [
    "Kushal Sai Vema", "Software Engineer", "Full-Stack Developer",
    "Cloud Engineer", "DevOps", "React", "Go", "AWS", "Terraform", "Seattle",
  ],
  authors: [{ name: "Kushal Sai Vema" }],
  creator: "Kushal Sai Vema",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kushalsai.dev",
    siteName: "Kushal Sai Vema",
    title: "Kushal Sai Vema — Software Engineer",
    description:
      "Software Engineer: 90% security uplift · 84% faster deploys · 95% less flaky tests. Full-Stack, Cloud, DevOps.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Kushal Sai Vema" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kushal Sai Vema — Software Engineer",
    description: "Full-Stack · Cloud · DevOps · AI. Always building.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrains.variable} ${dmSerif.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
