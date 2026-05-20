import Image from "next/image";
import neuron from "../../../public/neuron-no-bg-full-resolution.png";
import { FadeIn } from "./FadeIn";
import { Panel } from "./Panel";

const items = [
  {
    title: "AI News & Papers",
    body: "Discuss the latest advances and key research through curated paper breakdowns.",
  },
  {
    title: "Competitive Projects",
    body: "Build and iterate on AI and systems projects, including competitions.",
  },
  {
    title: "Concept Deep Dives",
    body: "Explore core ideas and model internals: backprop, GPUs, training, system design.",
  },
  {
    title: "Workshops & Speakers",
    body: "Hands-on workshops and guest speakers from industry and research.",
  },
  {
    title: "Community & Game Nights",
    body: "Build friendships and have some fun with people who care about the same things.",
  },
];

export function WhatWeDo() {
  return (
    <Panel
      tone="persimmon"
      title="What We Do"
      media={
        <div className="absolute inset-0 bg-[color:var(--color-ink)] flex items-center justify-center p-[clamp(24px,5vw,64px)]">
          <div className="relative h-full w-full">
            <Image
              src={neuron}
              alt=""
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-contain object-center"
            />
          </div>
        </div>
      }
    >
      <ol className="relative">
        {items.map((item, i) => {
          const n = String(i + 1).padStart(2, "0");
          const isLast = i === items.length - 1;
          return (
            <FadeIn
              key={item.title}
              as="li"
              delay={i * 80}
              className="relative pl-[88px] pb-7 last:pb-0"
            >
              <div className="absolute left-0 top-0 w-[60px]">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--panel-mute)]">
                  {n}
                </p>
              </div>

              <span
                aria-hidden
                className="absolute left-[72px] top-[3px] block h-3 w-3 border border-[color:var(--color-gold)] bg-[color:var(--color-persimmon)]"
              />

              {!isLast && (
                <span
                  aria-hidden
                  className="absolute left-[77px] top-[18px] bottom-[-8px] w-px bg-[color:var(--panel-rule)]"
                />
              )}

              <h3 className="font-display text-[19px] leading-[1.3] tracking-[-0.005em] text-[color:var(--color-ivory)]">
                {item.title}
              </h3>
              <p className="mt-1.5 max-w-[42ch] text-[14px] leading-[1.6] text-[color:var(--panel-mute)]">
                {item.body}
              </p>
            </FadeIn>
          );
        })}
      </ol>
    </Panel>
  );
}
