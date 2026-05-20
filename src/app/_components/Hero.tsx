import Image from "next/image";
import Link from "next/link";
import hero from "../../../public/hero-new.png";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--color-ink)]">
      <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[16/10] lg:aspect-[16/9]">
        <Image
          src={hero}
          alt="A copper-orange neuron above a dark wave of dotted network connections"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Soft top fade for sticky-header legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[color:var(--color-background)]/85 to-transparent"
        />

        {/* Bottom-left vignette anchors the headline */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(32,33,32,0.55)_0%,rgba(32,33,32,0.25)_30%,transparent_60%)]"
        />

        <div className="absolute inset-x-0 bottom-0 px-[var(--panel-pad-x)] pb-[clamp(28px,7vh,80px)] pt-16">
          <div className="max-w-[42ch]">
            <p className="kicker kicker--ivory mb-6">
              Thinking Machines · NCSU · Fall &rsquo;26
            </p>

            <h1 className="font-display text-[clamp(44px,11vw,128px)] leading-[0.92] tracking-[-0.015em] text-[color:var(--color-ivory)]">
              THINKING
              <br />
              MACHINES
            </h1>

            <p className="font-display mt-5 text-[clamp(20px,2.4vw,30px)] leading-[1.2] text-[color:var(--color-gold)]">
              We&rsquo;re Thinking Machines building Thinking Machines.
            </p>

            <p className="mt-6 max-w-[44ch] text-[15.5px] leading-[1.7] text-[color:var(--color-ivory)]/85">
              A growing group of NCSU students. We train deep neural nets on
              large datasets and meet weekly to learn, build, and push the
              state of AI forward.
            </p>

            <Link
              href="#"
              className="group mt-8 inline-flex items-center gap-3 bg-[color:var(--color-persimmon)] px-6 py-3.5 text-[14px] font-medium text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#c64812] active:translate-y-px"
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
      </div>
    </section>
  );
}
