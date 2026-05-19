import Image from "next/image";
import Link from "next/link";
import hero from "../../../public/hero-new.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--color-background)]">
      {/* Full-bleed hero illustration */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero}
          alt="A copper-orange neuron above a dark wave of dotted network connections"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
      </div>

      {/* Gradient overlay — cream → transparent across the left ~55%, ensures text legibility. */}
      <div
        aria-hidden
        className="absolute inset-0 z-[5] bg-gradient-to-r from-[color:var(--color-background)] from-15% via-[color:var(--color-background)]/45 via-55% to-transparent"
      />

      <div className="relative z-10 mx-auto flex max-w-[1280px] items-center px-6 sm:px-10 min-h-[clamp(460px,56vw,720px)]">
        <div className="max-w-[44ch] [backdrop-filter:blur(1.5px)]">
          <h1 className="font-display text-[clamp(52px,7.4vw,108px)] leading-[0.94] tracking-[-0.015em] text-[color:var(--color-ink)]">
            THINKING
            <br />
            MACHINES
          </h1>

          <p className="font-display mt-6 text-[clamp(22px,2.4vw,30px)] leading-[1.2] text-[color:var(--color-persimmon)]">
            We&rsquo;re Thinking Machines
            <br className="hidden sm:inline" /> building Thinking Machines.
          </p>

          <p className="mt-7 max-w-[44ch] text-[15.5px] leading-[1.7] text-[color:var(--color-ink-mute)]">
            A growing group of NCSU students. We train deep neural nets on large
            datasets and meet weekly to learn, build, and push the state of AI
            forward.
          </p>

          <Link
            href="#"
            className="group mt-9 inline-flex items-center gap-3 bg-[color:var(--color-persimmon)] px-6 py-3.5 text-[14px] font-medium text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#c64812] active:translate-y-px"
          >
            Join Thinking Machines
            <span
              aria-hidden
              className="inline-flex h-7 w-7 items-center justify-center bg-[color:var(--color-ivory)]/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
