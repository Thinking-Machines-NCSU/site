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
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[color:var(--color-background)]/90 to-transparent"
        />

        {/* Strong bottom-left scrim — ink that fades up + right to keep illustration visible */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(20,20,20,0.85)_0%,rgba(20,20,20,0.65)_30%,rgba(20,20,20,0.2)_60%,transparent_85%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-[70%] bg-[linear-gradient(to_right,rgba(20,20,20,0.55)_0%,rgba(20,20,20,0.2)_50%,transparent_100%)]"
        />

        <div className="absolute inset-x-0 bottom-0 px-[var(--panel-pad-x)] pb-[clamp(32px,7vh,88px)] pt-20">
          <div className="max-w-[44ch]">
            <p className="kicker kicker--ivory mb-6">
              Thinking Machines · NCSU · Fall &rsquo;26
            </p>

            <h1 className="font-display text-[clamp(44px,10.5vw,124px)] leading-[0.95] tracking-[0.005em] text-[color:var(--color-ivory)]">
              THINKING
              <br />
              MACHINES
            </h1>

            <p className="font-display mt-5 text-[clamp(18px,2vw,26px)] leading-[1.25] tracking-[0.01em] text-[color:var(--color-button)]">
              We&rsquo;re Thinking Machines building Thinking Machines.
            </p>

            <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.7] text-[color:var(--color-ivory)]">
              A growing group of NCSU students. We train deep neural nets on
              large datasets and meet weekly to learn, build, and push the
              state of AI forward.
            </p>

            <Link
              href="#"
              className="font-link group mt-8 inline-flex items-center gap-3 bg-[color:var(--color-button)] px-6 py-3.5 text-[12px] uppercase tracking-[0.14em] text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[color:var(--color-button-hover)] active:translate-y-px"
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
