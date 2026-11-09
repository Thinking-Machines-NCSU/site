import Image from "next/image";
import Link from "next/link";
import hero from "../../../public/hero-new.png";
import { FadeIn } from "./FadeIn";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--color-ink)]">
      <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[16/10] lg:aspect-[16/9]">
        <FadeIn variant="scale" className="absolute inset-0">
          <Image
            src={hero}
            alt="A copper-orange neuron above a dark wave of dotted network connections"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </FadeIn>

        {/* Bottom-half scrim only — top 50% stays fully open so the navbar blends with the illustration */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(18,18,18,0.92)_0%,rgba(18,18,18,0.6)_35%,transparent_65%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[70%] bg-[linear-gradient(to_right,rgba(18,18,18,0.7)_0%,rgba(18,18,18,0.3)_50%,transparent_100%)]"
        />

        <div className="absolute inset-x-0 bottom-0 px-[var(--panel-pad-x)] pb-[clamp(32px,7vh,88px)] pt-20">
          <div className="max-w-[44ch]">
            <FadeIn variant="blur" as="h1" className="font-display text-[clamp(44px,10.5vw,124px)] leading-[0.95] tracking-[0.005em] text-[color:var(--color-ivory)]">
              THINKING
              <br />
              MACHINES
            </FadeIn>

            <FadeIn
              variant="blur"
              delay={220}
              as="p"
              className="font-display mt-5 text-[clamp(18px,2vw,26px)] leading-[1.25] tracking-[0.01em] text-[color:var(--color-gold)] [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]"
            >
              NC State&rsquo;s AI club.
            </FadeIn>

            <FadeIn
              variant="blur"
              delay={420}
              as="p"
              className="mt-6 max-w-[44ch] text-[16px] leading-[1.7] text-[color:var(--color-ivory)] [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]"
            >
              Discuss AI and ML news, learn something new, and get hands-on
              experience with our flagship models (or pitch your own ML
              project).
            </FadeIn>

            <FadeIn variant="rise" delay={620} className="mt-8 inline-block">
              <Link
                href="https://linktr.ee/thinkingmachines"
                className="font-link group inline-flex items-center gap-3 bg-[color:var(--color-button)] px-6 py-3.5 text-[12px] uppercase tracking-[0.14em] text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[color:var(--color-button-hover)] active:translate-y-px"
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
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
