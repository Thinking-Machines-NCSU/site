import Image from "next/image";
import timeSeries from "../../../public/time-series.png";
import { SectionHeader } from "./SectionHeader";

const items = [
  {
    title: "AI News & Paper Breakdown",
    body: "Discuss the latest advances and key research.",
  },
  {
    title: "Project Work",
    body: "Build and iterate on AI and systems projects.",
  },
  {
    title: "Concept Deep Dives",
    body: "Explore core ideas and model internals.",
  },
  {
    title: "Workshops & Guest Speakers",
    body: "Learn from leaders and practitioners.",
  },
  {
    title: "Community & Game Nights",
    body: "Build friendships and have some fun.",
  },
];

export function Agenda() {
  return (
    <section className="relative border-t border-[color:var(--color-line)]/60">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 px-6 py-20 sm:px-10 md:grid-cols-12 md:gap-x-10 md:py-28">
        <div className="md:col-span-5">
          <SectionHeader title="Agenda" kicker="Every meeting has a purpose." />

          <ol className="mt-10 space-y-7">
            {items.map((item, i) => (
              <li key={item.title} className="relative pl-10">
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[color:var(--color-persimmon)] shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-persimmon)_15%,transparent)]"
                />
                {i < items.length - 1 ? (
                  <span
                    aria-hidden
                    className="absolute left-[7px] top-7 h-[calc(100%+1.75rem-1.25rem)] w-px bg-[color:var(--color-copper)]/40"
                  />
                ) : null}
                <h3 className="text-[15px] font-medium leading-[1.4] text-[color:var(--color-ink)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-[color:var(--color-ink-mute)]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-[13px] font-medium tracking-wide text-[color:var(--color-persimmon)]">
            Fridays at 5 PM
          </p>
        </div>

        {/* Right panel — dark ink chamber with the time-series image polarity-flipped
            via filter so the cream paper reads as dark slate and the copper waves glow. */}
        <div className="relative mt-12 md:col-span-7 md:mt-0">
          <div className="relative isolate aspect-[5/4] w-full overflow-hidden bg-[color:var(--color-ink)] md:aspect-auto md:h-full md:min-h-[460px]">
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
              alt="Hand-drawn time series of training loss curves overlaid with calculus annotations"
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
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
