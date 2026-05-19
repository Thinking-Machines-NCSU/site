import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

export function HowWeThink() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--color-background)]">
      {/* Section-absolute video — anchored to viewport right at every width on md+. */}
      <FadeIn delay={150} className="relative aspect-[4/3] w-full md:absolute md:inset-y-0 md:right-0 md:left-[41.667%] md:aspect-auto md:h-auto md:w-auto">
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
      </FadeIn>

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 md:grid-cols-12">
        <FadeIn className="px-6 py-14 sm:px-10 md:col-span-5 md:py-16 md:self-center">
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
      </div>
    </section>
  );
}
