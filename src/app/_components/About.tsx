import Image from "next/image";
import neuron from "../../../public/neuron-no-bg-full-resolution.png";
import team from "../../../public/team-new.jpg";
import { FadeIn } from "./FadeIn";
import { SectionHeader } from "./SectionHeader";

const stroke = "#dc5419";

const facts = [
  {
    body: (
      <>
        We meet every Friday at 5pm at the
        <br /> NC State Albright Entrepreneurship Garage.
      </>
    ),
    Icon: () => (
      <svg viewBox="0 0 28 28" fill="none" stroke={stroke} strokeWidth="1.3" aria-hidden="true">
        <circle cx="14" cy="14" r="9" />
        <path d="M14 8v6l4 2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    body: (
      <>
        We host weekly meetings during the semester
        <br /> to learn, build, and explore together.
      </>
    ),
    Icon: () => (
      <svg viewBox="0 0 28 28" fill="none" stroke={stroke} strokeWidth="1.3" aria-hidden="true">
        <rect x="5" y="7" width="18" height="15" rx="2" />
        <path d="M5 12h18M10 5v4M18 5v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    body: (
      <>
        Open to all NCSU students
        <br /> who love to learn and build.
      </>
    ),
    Icon: () => (
      <svg viewBox="0 0 28 28" fill="none" stroke={stroke} strokeWidth="1.3" aria-hidden="true">
        <circle cx="11" cy="11" r="3" />
        <circle cx="19" cy="12" r="2.5" />
        <path d="M5 22c0-3 2.5-5.5 6-5.5s6 2.5 6 5.5M17 22c0-2.4 1.8-4.5 4-4.5s4 2.1 4 4.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function About() {
  return (
    <section id="about" className="relative bg-[color:var(--color-background)]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 md:grid-cols-12 md:items-stretch md:gap-x-8">
        {/* Team photo — on md+ it absolutely fills its column (= section height) and bleeds left past the viewport edge */}
        <FadeIn className="relative md:col-span-5">
          <div className="relative aspect-[5/4] w-full overflow-hidden bg-[color:var(--color-ink-soft)] md:absolute md:inset-y-0 md:left-[-6vw] md:right-0 md:aspect-auto md:h-auto md:w-auto lg:left-[-10vw]">
            <Image
              src={team}
              alt="Members of the Thinking Machines club gathered on a staircase in the NC State Entrepreneurship Garage"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              placeholder="blur"
              className="object-cover object-top"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[color:var(--color-ink)]/55 to-transparent"
            />
            <span className="kicker absolute bottom-4 left-5 text-[color:var(--color-ivory)]">
              Spring &rsquo;26
            </span>
          </div>
        </FadeIn>

        <div className="px-6 py-14 sm:px-10 md:col-span-5 md:py-16 md:self-center">
          <FadeIn>
            <SectionHeader title="About Us" />
            <p className="mt-7 max-w-[44ch] text-[15.5px] leading-[1.75] text-[color:var(--color-ink-mute)]">
              Thinking Machines is a growing group of NCSU students passionate
              about artificial intelligence and systems.
            </p>
          </FadeIn>

          <ul className="mt-10 space-y-7">
            {facts.map((fact, i) => (
              <FadeIn as="li" key={i} delay={i * 80} className="flex gap-5">
                <div className="mt-0.5 h-7 w-7 shrink-0">
                  <fact.Icon />
                </div>
                <p className="text-[14.5px] leading-[1.6] text-[color:var(--color-ink-mute)]">
                  {fact.body}
                </p>
              </FadeIn>
            ))}
          </ul>
        </div>

        {/* Neuron decoration — fills the section vertically and bleeds past the right viewport edge */}
        <div className="relative hidden md:col-span-2 md:block">
          <div className="relative aspect-square w-full md:absolute md:inset-y-0 md:left-0 md:right-[-6vw] md:aspect-auto md:h-auto md:w-auto lg:right-[-10vw]">
            <Image
              src={neuron}
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, 25vw"
              className="object-contain object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
