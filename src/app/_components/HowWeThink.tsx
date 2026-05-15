import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

export function HowWeThink() {
  return (
    <section className="bg-[color:var(--color-ivory)]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-8 gap-y-10 px-6 py-12 sm:px-10 md:grid-cols-12 md:items-stretch md:py-14 md:min-h-[460px]">
        <FadeIn className="md:col-span-5 md:col-start-1 md:self-center">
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
              We believe the best way to learn AI is by building it, one
              weight update, one tokenizer, one training run at a time.
            </p>
          </div>
        </FadeIn>

        {/* Transparent WebM lets the cream background show through; 4K MP4 fallback for browsers without alpha WebM */}
        <FadeIn delay={150} className="md:col-span-7 md:col-start-6">
          <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[420px]">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/branded-network-pass-poster.png"
              aria-label="Animated diagram of a neural network forward pass, copper nodes lighting up across layers"
              className="h-full w-full object-contain"
            >
              <source src="/branded-network-pass-transparent.webm" type="video/webm" />
              <source src="/branded-network-pass-4k.mp4" type="video/mp4" />
            </video>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
