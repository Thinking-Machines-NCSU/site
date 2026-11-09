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
      tone="ink"
      title="What We Do"
      media={
        <div className="absolute inset-0 bg-[color:var(--color-ink)] overflow-hidden">
          <Image
            src={neuron}
            alt=""
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-center scale-110"
          />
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
              variant="blur"
              as="li"
              delay={300 + i * 95}
              className="relative grid grid-cols-[72px_20px_minmax(0,1fr)] gap-x-5 pb-8 last:pb-0"
            >
              <div className="self-start font-mono text-[11px] uppercase tracking-[0.18em] leading-[1.55]">
                <div className="text-[color:var(--color-persimmon)]">{n}</div>
              </div>

              <div className="relative">
                <span
                  aria-hidden
                  className="absolute top-[5px] left-1/2 z-10 block h-[10px] w-[10px] -translate-x-1/2 rounded-full border border-[color:var(--color-persimmon)] bg-[color:var(--color-ink)]"
                />
                {!isLast && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-[20px] -bottom-[28px] -translate-x-1/2 w-px bg-[color:color-mix(in_oklch,var(--color-ivory)_32%,transparent)]"
                  />
                )}
              </div>

              <div className="self-start">
                <h3 className="font-display text-[16px] font-medium leading-[1.3] tracking-[0.005em] text-[color:var(--color-ivory)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[42ch] text-[13.5px] leading-[1.55] text-[color:color-mix(in_oklch,var(--color-ivory)_65%,transparent)]">
                  {item.body}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </ol>
    </Panel>
  );
}
