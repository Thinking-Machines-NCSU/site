import Image from "next/image";
import Link from "next/link";
import hero from "../../../public/hero-no-bg-full-resolution.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[color:var(--color-background)]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-y-8 px-6 pt-6 sm:px-10 md:grid-cols-12 md:items-stretch md:gap-x-6 md:pt-10 md:min-h-[560px]">
        <div className="md:col-span-7 lg:col-span-6 md:self-center md:pb-12">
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
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[color:var(--color-persimmon)] px-6 py-3.5 text-[14px] font-medium text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#c64812] active:translate-y-px"
          >
            Join Thinking Machines
            <span
              aria-hidden
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[color:var(--color-ivory)]/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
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

        {/* Hero image — on md+ absolutely fills its column (= section row height) and
            bleeds past the right viewport edge. No bottom gap. */}
        <div className="relative md:col-span-5 md:col-start-8 lg:col-span-6 lg:col-start-7">
          <div className="relative aspect-[4/3] w-[calc(100%+6vw)] mr-[-6vw] sm:mr-[-10vw] sm:w-[calc(100%+10vw)] md:absolute md:inset-y-0 md:left-0 md:right-[-12vw] md:aspect-auto md:h-auto md:w-auto lg:right-[-10vw]">
            <Image
              src={hero}
              alt="A copper-orange neuron illustration with a black wave of dotted network connections trailing beneath it"
              fill
              priority
              sizes="(min-width: 1024px) 60vw, (min-width: 768px) 55vw, 110vw"
              className="object-contain object-right md:object-right-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
