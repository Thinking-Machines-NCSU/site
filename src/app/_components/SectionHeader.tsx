type Tone = "ink" | "ivory";

interface SectionHeaderProps {
  title: string;
  kicker?: string;
  tone?: Tone;
}

export function SectionHeader({ title, kicker, tone = "ink" }: SectionHeaderProps) {
  const isInk = tone === "ink";
  return (
    <div>
      <div className="flex items-center gap-5">
        <h2
          className={`font-display text-[clamp(36px,5vw,56px)] leading-[1.05] ${
            isInk ? "text-[color:var(--color-ink)]" : "text-[color:var(--color-ivory)]"
          }`}
        >
          {title}
        </h2>
        <span
          aria-hidden
          className={`h-px w-14 ${
            isInk ? "bg-[color:var(--color-copper)]" : "bg-[color:var(--color-gold)]"
          }`}
        />
      </div>
      {kicker ? (
        <p
          className={`font-display mt-3 text-[clamp(18px,1.9vw,22px)] leading-[1.3] ${
            isInk
              ? "text-[color:var(--color-persimmon)]"
              : "text-[color:var(--color-gold)]"
          }`}
        >
          {kicker}
        </p>
      ) : null}
    </div>
  );
}
