import type { Metadata } from "next";
import { Hanken_Grotesk, JetBrains_Mono, Newsreader, Tiro_Devanagari_Hindi } from "next/font/google";
import { Providers } from "@/components/providers";
import { site } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});
const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-tiro",
  display: "swap",
});
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vaani — every conversation, written down",
    template: "%s — Vaani",
  },
  description:
    "Vaani records in-person conversations and gives you the transcript, summary, decisions and tasks — in Hindi, English and Hinglish.",
  openGraph: {
    title: "Vaani — every conversation, written down",
    description: "Transcripts, summaries and tasks from real Indian conversations. Hindi, English, Hinglish.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${hanken.variable} ${newsreader.variable} ${tiro.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
