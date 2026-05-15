import { About } from "./_components/About";
import { Events } from "./_components/Events";
import { Footer } from "./_components/Footer";
import { Header } from "./_components/Header";
import { Hero } from "./_components/Hero";
import { HowWeThink } from "./_components/HowWeThink";
import { Quote } from "./_components/Quote";
import { WhatWeDo } from "./_components/WhatWeDo";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <HowWeThink />
        <Events />
        <WhatWeDo />
        <About />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
