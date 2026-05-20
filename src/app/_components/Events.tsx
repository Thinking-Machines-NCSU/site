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
              as="li"
              delay={i * 90}
              className="relative grid grid-cols-[64px_24px_minmax(0,1fr)] items-start gap-4 pb-7 last:pb-0"
            >
              {/* Time column — two-line label */}
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[color:var(--panel-mute)] leading-[1.5]">
                <div>Week</div>
                <div className="text-[color:var(--color-ivory)]">{n}</div>
              </div>

              {/* Dot + vertical hairline column */}
              <div className="relative flex items-start justify-center pt-1">
                <span
                  aria-hidden
                  className="block h-3 w-3 border border-[color:var(--color-button)] bg-transparent"
                />
                {!isLast && (
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-[18px] bottom-[-12px] w-px -translate-x-1/2 bg-[color:var(--panel-rule)]"
                  />
                )}
              </div>

              {/* Content column */}
              <div>
                <h3 className="font-display text-[15px] uppercase tracking-[0.03em] leading-[1.3] text-[color:var(--color-ivory)]">
                  {week.title}
                </h3>
                <p className="mt-1 max-w-[40ch] text-[13px] leading-[1.55] text-[color:var(--panel-mute)]">
                  {week.body}
                </p>
              </div>
            </FadeIn>
          );
        })}
      </ol>

      <FadeIn delay={weeks.length * 90} className="mt-10">
        <Link href="#events" className="panel-link font-link text-[11px] uppercase tracking-[0.14em]">
          See full schedule
          <span className="panel-link__icon rounded-full">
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
