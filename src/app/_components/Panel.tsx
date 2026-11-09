import type { ReactNode } from "react";
import { FadeIn } from "./FadeIn";

type Tone = "cream" | "sand" | "persimmon" | "ink";
type Split = "5-7" | "6-6" | "7-5";

interface PanelProps {
  id?: string;
  tone: Tone;
  kicker?: ReactNode;
  title?: ReactNode;
  eyebrow?: ReactNode;
  children?: ReactNode;
  media: ReactNode;
  reverse?: boolean;
  split?: Split;
  textured?: boolean;
  mediaClassName?: string;
}

const toneClass: Record<Tone, string> = {
  cream: "panel-cream",
  sand: "panel-sand",
  persimmon: "panel-persimmon",
  ink: "panel-ink",
};

const splitMap: Record<Split, { normal: string; reverse: string }> = {
  "5-7": {
    normal: "lg:grid-cols-[5fr_7fr]",
    reverse: "lg:grid-cols-[7fr_5fr]",
  },
  "6-6": {
    normal: "lg:grid-cols-2",
    reverse: "lg:grid-cols-2",
  },
  "7-5": {
    normal: "lg:grid-cols-[7fr_5fr]",
    reverse: "lg:grid-cols-[5fr_7fr]",
  },
};

export function Panel({
  id,
  tone,
  kicker,
  title,
  eyebrow,
  children,
  media,
  reverse = false,
  split = "5-7",
  textured = false,
  mediaClassName = "min-h-[clamp(240px,42vw,520px)]",
}: PanelProps) {
  return (
    <section
      id={id}
      className={`${toneClass[tone]}${textured ? " panel-textured" : ""} relative grid grid-cols-1 ${
        reverse ? splitMap[split].reverse : splitMap[split].normal
      }`}
    >
      <div
        className={`flex flex-col justify-center px-[var(--panel-pad-x)] py-[var(--panel-pad-y)] ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        {kicker ? (
          <FadeIn
            variant="fade"
            as="p"
            className={`kicker mb-6 ${
              tone === "persimmon" || tone === "ink"
                ? "kicker--ivory"
                : "text-[color:var(--panel-accent)]"
            }`}
          >
            {kicker}
          </FadeIn>
        ) : null}

        {title ? (
          <FadeIn
            variant="blur"
            delay={kicker ? 120 : 0}
            as="h2"
            className="font-display text-[clamp(34px,5vw,56px)] leading-[1.05] tracking-[-0.01em]"
          >
            {title}
          </FadeIn>
        ) : null}

        {eyebrow ? (
          <FadeIn
            variant="blur"
            delay={title ? 280 : kicker ? 160 : 0}
            as="p"
            className="font-display mt-4 text-[clamp(18px,1.9vw,22px)] leading-[1.3] text-[color:var(--panel-accent)]"
          >
            {eyebrow}
          </FadeIn>
        ) : null}

        {children ? <div className="mt-8">{children}</div> : null}
      </div>

      <div
        className={`relative ${mediaClassName} overflow-hidden ${
          reverse ? "lg:order-1" : ""
        }`}
      >
        <FadeIn variant="scale" className="absolute inset-0">
          {media}
        </FadeIn>
      </div>
    </section>
  );
}
