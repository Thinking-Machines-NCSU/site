import { About } from "./_components/About";
import { Footer } from "./_components/Footer";
import { Header } from "./_components/Header";
import { Hero } from "./_components/Hero";
import { HowWeThink } from "./_components/HowWeThink";
import { Quote } from "./_components/Quote";
import { WhatWeDo } from "./_components/WhatWeDo";

// Structured data so search engines know this is NC State's student AI club.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Thinking Machines",
  alternateName: ["NC State AI Club", "NCSU AI Club", "Thinking Machines NCSU"],
  description:
    "NC State's AI club. Discuss AI and ML news, learn something new, and get hands-on with our flagship models.",
  url: "https://www.thinkingmachinesncsu.org",
  logo: "https://www.thinkingmachinesncsu.org/TMNewLogo.png",
  email: "thinkingmachines-org@ncsu.edu",
  sameAs: ["https://linktr.ee/thinkingmachines"],
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "North Carolina State University",
    url: "https://www.ncsu.edu",
  },
  location: {
    "@type": "Place",
    name: "Fitts-Woolard Hall, Room 2121",
    address: {
      "@type": "PostalAddress",
      streetAddress: "915 Partners Way",
      addressLocality: "Raleigh",
      addressRegion: "NC",
      postalCode: "27606",
      addressCountry: "US",
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="main">
        <Hero />
        <HowWeThink />
        <WhatWeDo />
        <About />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
