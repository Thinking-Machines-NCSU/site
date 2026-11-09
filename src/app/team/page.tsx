import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "../_components/FadeIn";
import { Footer } from "../_components/Footer";
import { Header } from "../_components/Header";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the officers of Thinking Machines, NC State's AI club, and get in touch at thinkingmachines-org@ncsu.edu.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Our Team | Thinking Machines, NC State AI Club",
    description: "Meet the officers of Thinking Machines, NC State's AI club.",
    url: "/team",
    siteName: "Thinking Machines, NC State AI Club",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team | Thinking Machines, NC State AI Club",
    description: "Meet the officers of Thinking Machines, NC State's AI club.",
    images: ["/opengraph-image.jpg"],
  },
};

const email = "thinkingmachines-org@ncsu.edu";

const team = [
  { name: "Zachary Norton", role: "President", photo: "/zach.jpg", linkedin: "https://www.linkedin.com/in/zachary-norton/" },
  { name: "Jonathan Duran-Ortiz", role: "Co-President", photo: "/jonathan.jpg", linkedin: "https://www.linkedin.com/in/jonathan-d-1069851b1/" },
  { name: "Owen Voorhees", role: "Secretary", photo: "/owen.jpg", linkedin: "https://www.linkedin.com/in/owen-voorhees-a62b97266/" },
  { name: "Adam Biscoe", role: "Treasurer", photo: "/adam.jpeg", linkedin: "https://www.linkedin.com/in/adam-biscoe/" },
  { name: "Edgar Duran-Ortiz", role: "Social Media", photo: "/edgar.jpeg", linkedin: "https://www.linkedin.com/in/edgar-duran-ortiz-8187173a5/" },
  { name: "Talha Djibril", role: "Member Liaison", photo: "/talha.png", linkedin: "https://www.linkedin.com/in/talha-djibril-7a0393181/" },
];

export default function TeamPage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="panel-cream px-[var(--panel-pad-x)] py-[var(--panel-pad-y)]">
          <div className="mx-auto max-w-[1280px]">
            <FadeIn variant="fade" as="p" className="kicker mb-6 text-[color:var(--panel-accent)]">
              Contact
            </FadeIn>
            <FadeIn variant="blur" delay={120} as="h1" className="font-display text-[clamp(40px,7vw,88px)] leading-[1.02] tracking-[-0.01em]">
              Our Team
            </FadeIn>
            <FadeIn variant="blur" delay={280} as="p" className="font-display mt-4 text-[clamp(18px,1.9vw,22px)] leading-[1.3] text-[color:var(--panel-accent)]">
              Get in touch with the club, or with any of us directly.
            </FadeIn>

            <FadeIn variant="rise" delay={400} className="mt-10 flex items-center gap-5">
              <Link href={`mailto:${email}`} aria-label={`Email ${email}`} className="shrink-0">
                <Image src="/TMNewLogo.png" alt="" width={72} height={72} />
              </Link>
              <div>
                <p className="font-display text-[20px]">Thinking Machines</p>
                <Link href={`mailto:${email}`} className="panel-link font-link text-[12px] tracking-[0.06em]">
                  {email}
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="panel-ink px-[var(--panel-pad-x)] py-[var(--panel-pad-y)]">
          <ul className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <FadeIn key={m.name} variant="blur" as="li" delay={150 + i * 90}>
                <div className="relative aspect-square overflow-hidden bg-[color:var(--color-ink-soft)]">
                  <Image src={m.photo} alt={`${m.name}, ${m.role} of Thinking Machines`} fill loading={i < 3 ? "eager" : "lazy"} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <p className="kicker mt-5 text-[color:var(--color-persimmon)]">{m.role}</p>
                <h2 className="font-display mt-2 text-[22px] leading-[1.25]">{m.name}</h2>
                <Link href={m.linkedin} target="_blank" rel="noopener noreferrer" className="panel-link font-link mt-3 inline-flex text-[11px] uppercase tracking-[0.14em]">
                  LinkedIn
                </Link>
              </FadeIn>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
