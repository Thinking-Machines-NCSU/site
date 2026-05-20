import { FadeIn } from "./FadeIn";
import { Panel } from "./Panel";

export function HowWeThink() {
  return (
    <Panel
      tone="ink"
      title="How We Think"
      eyebrow="Understanding neural systems by building them."
      media={
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/branded-network-pass-poster.png"
          aria-label="Animated diagram of a neural network forward pass, copper nodes lighting up across layers"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/branded-network-pass-transparent.webm" type="video/webm" />
          <source src="/branded-network-pass-4k.mp4" type="video/mp4" />
        </video>
      }
    >
      <FadeIn className="max-w-[44ch] space-y-4 text-[15.5px] leading-[1.75] text-[color:var(--panel-mute)]">
        <p>
          We learn backpropagation, train on GPUs, benchmark performance, and
          experiment to understand how models actually work.
        </p>
        <p>
          We believe the best way to learn AI is by building it, one weight
          update, one tokenizer, one training run at a time.
        </p>
      </FadeIn>
    </Panel>
  );
}
