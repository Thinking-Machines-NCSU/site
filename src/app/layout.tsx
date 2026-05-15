import type { Metadata } from "next";
import { EB_Garamond, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-eb-garamond",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thinking Machines — NCSU",
  description:
    "We're Thinking Machines building Thinking Machines. A growing group of NCSU students training deep neural nets and shipping real work. Fridays at 5pm, Albright Entrepreneurship Garage.",
  metadataBase: new URL("https://thinkingmachines.local"),
  openGraph: {
    title: "Thinking Machines — NCSU",
    description:
      "A growing group of NCSU students training deep neural nets and shipping real work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ebGaramond.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
