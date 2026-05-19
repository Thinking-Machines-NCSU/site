import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

interface Item {
  title: string;
  body: string;
  Icon: () => React.JSX.Element;
}

const stroke = "#dc5419";

const items: Item[] = [
  {
    title: "AI News & Papers",
    body: "Discuss the latest advances and key research through curated paper breakdowns.",
    Icon: () => (
      <svg viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <path d="M7 6h14v20H10a3 3 0 0 1-3-3V6Z" strokeLinejoin="round" />
        <path d="M21 11h4v12a3 3 0 0 1-3 3" strokeLinejoin="round" />
        <path d="M10 10h8M10 14h8M10 18h6M10 22h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Competitive Projects",
    body: "Build and iterate on AI and systems projects, including competitions.",
    Icon: () => (
      <svg viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <path d="M11 6h10v6a5 5 0 0 1-10 0V6Z" strokeLinejoin="round" />
        <path d="M11 8H7v2a3 3 0 0 0 3 3M21 8h4v2a3 3 0 0 1-3 3" strokeLinejoin="round" />
        <path d="M14 17v3h4v-3M11 24h10M12 26h8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Concept Deep Dives",
    body: "Explore core ideas and model internals: backprop, GPUs, training, system design.",
    Icon: () => (
      <svg viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <rect x="9" y="9" width="14" height="14" rx="2" />
        <rect x="13" y="13" width="6" height="6" rx="1" />
        <path d="M13 6v3M19 6v3M13 23v3M19 23v3M6 13h3M6 19h3M23 13h3M23 19h3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Workshops & Speakers",
    body: "Hands-on workshops and guest speakers from industry and research.",
    Icon: () => (
      <svg viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <rect x="13" y="6" width="6" height="14" rx="3" />
        <path d="M9 16a7 7 0 0 0 14 0M16 23v4M12 27h8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Community & Game Nights",
    body: "Build friendships and have some fun with people who care about the same things.",
    Icon: () => (
      <svg viewBox="0 0 32 32" fill="none" stroke={stroke} strokeWidth="1.4" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <circle cx="22" cy="13" r="2.5" />
        <path d="M6 24c0-3.3 2.7-6 6-6s6 2.7 6 6M18 24c0-2.8 1.9-5 4-5s4 2.2 4 5" strokeLinecap="round" />
      </svg>
    ),
  },
];

// Tint per card — middle most saturated, edges fading toward ivory. Creates
// rhythm so the grid doesn't read as a flat repeating template.
const cardTints = [
  "bg-[color:var(--color-ivory)]",
  "bg-[color:var(--color-sand)]/55",
  "bg-[color:var(--color-sand)]",
  "bg-[color:var(--color-sand)]/55",
  "bg-[color:var(--color-ivory)]",
];

export function WhatWeDo() {
  return (
    <section className="bg-[color:var(--color-background)]">
      <div className="mx-auto max-w-[1280px] px-6 py-12 sm:px-10 md:py-14">
        <FadeIn>
          <SectionHeader title="What We Do" />
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((item, i) => (
            <FadeIn
              as="article"
              key={item.title}
              delay={i * 80}
              className={`${cardTints[i]} flex flex-col gap-5 px-6 py-8 transition-colors duration-300 hover:bg-[color:var(--color-sand)]`}
            >
              <div className="h-10 w-10">
                <item.Icon />
              </div>
              <h3 className="text-[15px] font-medium leading-[1.35] text-[color:var(--color-ink)]">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-[color:var(--color-ink-mute)]">
                {item.body}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
