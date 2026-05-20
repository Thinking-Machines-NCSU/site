import Image from "next/image";
import Link from "next/link";
import timeSeries from "../../../public/time-series-new.png";
import { FadeIn } from "./FadeIn";
import { Panel } from "./Panel";

const weeks = [
  {
    title: "Introductions",
    body: "Meet the officers, see what we'll build this semester, and run through deep-learning fundamentals.",
  },
  {
    title: "Running models on GPUs",
    body: "Guest talk from NVIDIA on how inference actually works on real hardware.",
  },
  {
    title: "Building GPT-2 with nanochat",
    body: "Walking through Andrej Karpathy's nanochat: tokenization, training loop, sampling.",
  },
  {
    title: "Backprop, by hand",
    body: "Trace gradients through a small network on paper, then verify in PyTorch.",
  },
  {
    title: "Benchmarks & beyond",
    body: "How modern models are evaluated, and where the metrics quietly lie.",
  },
];

export function Events() {
  return (
    <Panel
      id="events"
      tone="ink"
      kicker="Events"
      title={<>Fall &rsquo;26</>}
      eyebrow="A semester of building, in public."
      media={
        <Image
          src={timeSeries}
          alt="Copper waves and training-loss curves overlaid with calculus annotations"
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-[center_30%]"
        />
      }
    >
      <ol className="relative">
        {weeks.map((week, i) => {
          const n = String(i + 1).padStart(2, "0");
          const isLast = i === weeks.length - 1;
          return (
            <FadeIn
              key={week.title}
              variant="blur"
              as="li"
              delay={350 + i * 110}
              className="relative grid grid-cols-[72px_20px_minmax(0,1fr)] gap-x-5 pb-8 last:pb-0"
            >
              {/* Time column — DAY/WEEK label in persimmon + date code in ivory */}
              <div className="self-start font-mono text-[11px] uppercase tracking-[0.18em] leading-[1.55]">
                <div className="text-[color:var(--color-persimmon)]">Week</div>
                <div className="text-[color:var(--color-ivory)]">{n}</div>
              </div>

              {/* Dot + vertical hairline column — stretches full row height so the line bridges */}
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

              {/* Content column */}
              <div className="self-start">
                <h3 className="font-display text-[16px] font-medium leading-[1.3] tracking-[0.005em] text-[color:var(--color-ivory)]">
                  {week.title}
                </h3>
                <p className="mt-1.5 max-w-[42ch] text-[13.5px] leading-[1.55] text-[color:color-mix(in_oklch,var(--color-ivory)_65%,transparent)]">
                  {week.body}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </ol>

      <FadeIn variant="rise" delay={350 + weeks.length * 110} className="mt-10">
        <Link href="#events" className="panel-link font-link text-[11px] uppercase tracking-[0.14em]">
          See full schedule
          <span className="panel-link__icon panel-link__icon--circle">
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 5h7M5 1l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </Link>
      </FadeIn>
    </Panel>
  );
}
