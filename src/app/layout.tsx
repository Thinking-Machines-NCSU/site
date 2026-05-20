import type { Metadata } from "next";
import { Azeret_Mono, Chakra_Petch, Zen_Old_Mincho } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-chakra-petch",
  display: "swap",
});

const zenOldMincho = Zen_Old_Mincho({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-zen-old-mincho",
  display: "swap",
});

const azeretMono = Azeret_Mono({
  subsets: ["latin"],
  variable: "--font-azeret-mono",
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
      className={`${chakraPetch.variable} ${zenOldMincho.variable} ${azeretMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
