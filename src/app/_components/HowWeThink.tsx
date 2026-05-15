import { SectionHeader } from "./SectionHeader";

export function HowWeThink() {
  return (
    <section className="border-t border-[color:var(--color-line)]/60 bg-[color:var(--color-ivory)]/55">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-x-10 gap-y-12 px-6 py-20 sm:px-10 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5 md:col-start-1">
          <SectionHeader
            title="How We Think"
            kicker="Understanding neural systems by building them."
          />
          <div className="mt-8 max-w-[42ch] space-y-4 text-[15.5px] leading-[1.75] text-[color:var(--color-ink-mute)]">
            <p>
              We learn backpropagation, train on GPUs, benchmark performance,
              and experiment to understand how models actually work.
            </p>
            <p>
              We believe the best way to learn AI is by building it &mdash; one
              weight update, one tokenizer, one training run at a time.
            </p>
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden">
            <video
              src="/BrandedNetworkPass.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Animated diagram of a neural network forward pass, copper nodes lighting up across layers"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
