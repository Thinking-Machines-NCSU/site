import Image from "next/image";
import Link from "next/link";
import timeSeries from "../../../public/time-series.png";
import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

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
    <section id="events" className="relative">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 px-6 py-12 sm:px-10 md:grid-cols-12 md:items-stretch md:gap-x-10 md:py-14">
        <div className="md:col-span-5">
          <FadeIn>
            <p className="kicker mb-5 text-[color:var(--color-persimmon)]">Events</p>
            <SectionHeader
              title="Spring &rsquo;26"
              kicker="A semester of building, in public."
            />
          </FadeIn>

          <ol className="relative mt-12">
            {weeks.map((week, i) => {
              const n = String(i + 1).padStart(2, "0");
              const isLast = i === weeks.length - 1;
              return (
                <FadeIn key={week.title} as="li" delay={i * 90} className="relative pl-[120px] pb-9 last:pb-0">
                  {/* Date column */}
                  <div className="absolute left-0 top-0 w-[92px]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--color-ink-mute)]">
                      Week {n}
                    </p>
                  </div>

                  {/* Square marker on the divider */}
                  <span
                    aria-hidden
                    className="absolute left-[105px] top-[3px] block h-3 w-3 border border-[color:var(--color-persimmon)] bg-[color:var(--color-ivory)]"
                  />

                  {/* Continuous divider, drawn per-item from marker down to next marker */}
                  {!isLast && (
                    <span
                      aria-hidden
                      className="absolute left-[110px] top-[18px] bottom-[-12px] w-px bg-[color:var(--color-copper)]/45"
                    />
                  )}

                  {/* Content column */}
                  <h3 className="font-display text-[19px] leading-[1.3] tracking-[-0.005em] text-[color:var(--color-ink)]">
                    {week.title}
                  </h3>
                  <p className="mt-1.5 max-w-[38ch] text-[14px] leading-[1.6] text-[color:var(--color-ink-mute)]">
                    {week.body}
                  </p>
                </FadeIn>
              );
            })}
          </ol>

          <FadeIn delay={weeks.length * 90}>
            <Link
              href="#events"
              className="group mt-12 inline-flex items-center gap-3 text-[14px] font-medium text-[color:var(--color-ink)] transition-colors hover:text-[color:var(--color-persimmon)]"
            >
              See full schedule
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[color:var(--color-ink)]/25 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:border-[color:var(--color-persimmon)]/60">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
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
        </div>

        {/* Right panel: dark ink chamber bleeding to the page edge, full section height */}
        <div className="relative mt-14 md:col-span-7 md:mt-0">
          <div className="relative isolate aspect-[5/4] w-full overflow-hidden bg-[color:var(--color-ink)] md:mr-[-6vw] md:aspect-auto md:h-full md:w-[calc(100%+6vw)] lg:mr-[-10vw] lg:w-[calc(100%+10vw)]">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #db9d2e 1px, transparent 1px), linear-gradient(to bottom, #db9d2e 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <Image
              src={timeSeries}
              alt="Hand-drawn training loss curves overlaid with calculus annotations"
              fill
              sizes="(min-width: 768px) 65vw, 100vw"
              className="object-cover"
              style={{
                filter:
                  "invert(1) hue-rotate(180deg) saturate(1.6) brightness(0.92) contrast(1.05)",
              }}
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-[color:var(--color-ink)]/20 mix-blend-multiply"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-tr from-[color:var(--color-ink)]/85 via-transparent to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
