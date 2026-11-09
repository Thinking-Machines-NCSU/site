import Link from "next/link";
import teampic from "../../../public/teampic.jpg";
import nvidia from "../../../public/nvida.jpg";
import postNvidia from "../../../public/post-nvidia.jpg";
import gallery from "../../../public/last-ingallery.jpg";
import { FadeIn } from "./FadeIn";
import { Gallery } from "./Gallery";
import { Panel } from "./Panel";

const photos = [
  { src: teampic, alt: "Thinking Machines members together" },
  { src: nvidia, alt: "Thinking Machines NVIDIA guest talk" },
  { src: postNvidia, alt: "Members after the NVIDIA talk" },
  { src: gallery, alt: "Thinking Machines members in the gallery" },
];

const stroke = "#dc5419";

const facts = [
  {
    body: "We meet every Tuesday at 6:30pm in Fitts-Woolard Rm 2121.",
    Icon: () => (
      <svg viewBox="0 0 28 28" fill="none" stroke={stroke} strokeWidth="1.3" aria-hidden="true">
        <circle cx="14" cy="14" r="9" />
        <path d="M14 8v6l4 2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    body: "We host weekly meetings during the semester to learn, build, and explore together.",
    Icon: () => (
      <svg viewBox="0 0 28 28" fill="none" stroke={stroke} strokeWidth="1.3" aria-hidden="true">
        <rect x="5" y="7" width="18" height="15" rx="2" />
        <path d="M5 12h18M10 5v4M18 5v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    body: "Open to all who want to learn and build.",
    Icon: () => (
      <svg viewBox="0 0 28 28" fill="none" stroke={stroke} strokeWidth="1.3" aria-hidden="true">
        <circle cx="11" cy="11" r="3" />
        <circle cx="19" cy="12" r="2.5" />
        <path d="M5 22c0-3 2.5-5.5 6-5.5s6 2.5 6 5.5M17 22c0-2.4 1.8-4.5 4-4.5s4 2.1 4 4.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function About() {
  return (
    <Panel
      id="about"
      tone="cream"
      title="About Us"
      reverse
      split="5-7"
      media={<Gallery photos={photos} />}
      mediaClassName="aspect-[4/3] lg:aspect-auto lg:min-h-[520px]"
    >
      <FadeIn variant="blur" delay={200}>
        <p className="max-w-[44ch] text-[15.5px] leading-[1.75] text-[color:var(--panel-mute)]">
          Founded by the creators of{" "}
          <Link
            href="https://www.unboundedlab.com/blog/bartholomew"
            className="underline decoration-[color:var(--panel-accent)] underline-offset-4 hover:text-[color:var(--color-ink)]"
          >
            Bartholomew: A Vintage LLM
          </Link>
          , we saw that NCSU needed a club focusing on the hottest field right
          now: AI. We want to be a community for those passionate about
          artificial intelligence.
        </p>
      </FadeIn>

      <ul className="mt-9 space-y-6">
        {facts.map((fact, i) => (
          <FadeIn variant="blur" as="li" key={i} delay={360 + i * 110} className="flex gap-5">
            <div className="mt-0.5 h-7 w-7 shrink-0">
              <fact.Icon />
            </div>
            <p className="text-[14.5px] leading-[1.6] text-[color:var(--panel-mute)]">
              {fact.body}
            </p>
          </FadeIn>
        ))}
      </ul>
    </Panel>
  );
}
