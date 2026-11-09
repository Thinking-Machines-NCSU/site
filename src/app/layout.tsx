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

const description =
  "Thinking Machines is NC State's AI club. Discuss AI and ML news, learn something new, and get hands-on with our flagship models, or pitch your own ML project. Open to all NCSU students. Tuesdays at 6:30pm, Fitts-Woolard Rm 2121.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thinkingmachinesncsu.org"),
  title: {
    default: "Thinking Machines | NC State AI Club",
    template: "%s | Thinking Machines, NC State AI Club",
  },
  description,
  applicationName: "Thinking Machines",
  keywords: [
    "NC State AI club",
    "NCSU AI club",
    "NC State machine learning club",
    "NCSU machine learning",
    "artificial intelligence club Raleigh",
    "NC State student organization",
    "deep learning",
    "Thinking Machines NCSU",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Thinking Machines | NC State AI Club",
    description,
    url: "/",
    siteName: "Thinking Machines, NC State AI Club",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thinking Machines | NC State AI Club",
    description,
  },
  robots: { index: true, follow: true },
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
