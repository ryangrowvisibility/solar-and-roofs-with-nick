import type { Metadata } from "next";
import { Instrument_Serif, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Solar and Roofs with Nick — Fresno Roofing & Solar",
  description:
    "Nick answers the phone, climbs the roof himself, and delivers same-day quotes. Fresno-area roof repair, leak diagnosis, and solar installation. 5★ from 15 reviews.",
  openGraph: {
    title: "Solar and Roofs with Nick — Fresno Roofing & Solar",
    description:
      "Same-day roof diagnosis from Fresno's most responsive roofer. 5 stars across 15 reviews.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col bg-paper text-ink">
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
