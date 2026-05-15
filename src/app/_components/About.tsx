import Image from "next/image";
import neuron from "../../../public/neuron-no-bg-full-resolution.png";
import team from "../../../public/team.png";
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

const topics = [
  { title: "AI News & Paper Breakdown", body: "Discuss the latest advances and key research." },
  { title: "Project Work", body: "Build and iterate on AI and systems projects." },
  { title: "Concept Deep Dives", body: "Explore core ideas and model internals." },
  { title: "Workshops & Guest Speakers", body: "Learn from leaders and practitioners." },
  { title: "Community & Game Nights", body: "Build friendships and have some fun." },
];

export function About() {
  return (
    <section id="about" className="bg-[color:var(--color-ivory)]/45">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-x-8 gap-y-12 px-6 py-20 sm:px-10 md:grid-cols-12 md:py-24">
        <FadeIn className="md:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden bg-[color:var(--color-ink-soft)]">
            <Image
              src={team}
              alt="Five members of the Thinking Machines club gathered on a staircase in the NC State Entrepreneurship Garage"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              placeholder="blur"
              className="object-cover"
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

        <div className="md:col-span-5">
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

          {/* Topics we cover — moved from Agenda */}
          <FadeIn delay={facts.length * 80} className="mt-12">
            <div className="flex items-center gap-4">
              <p className="kicker text-[color:var(--color-copper)]">Topics we cover</p>
              <span aria-hidden className="h-px flex-1 bg-[color:var(--color-copper)]/40" />
            </div>
            <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {topics.map((topic) => (
                <div key={topic.title}>
                  <dt className="text-[14px] font-medium leading-[1.35] text-[color:var(--color-ink)]">
                    {topic.title}
                  </dt>
                  <dd className="mt-1 text-[13.5px] leading-[1.55] text-[color:var(--color-ink-mute)]">
                    {topic.body}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>
        </div>

        {/* Decorative neuron blueprint */}
        <div className="relative hidden md:col-span-2 md:block">
          <div className="relative mr-[-4vw] aspect-square w-[calc(100%+4vw)] lg:mr-[-6vw] lg:w-[calc(100%+6vw)]">
            <Image
              src={neuron}
              alt=""
              fill
              sizes="(min-width: 1024px) 22vw, 25vw"
              className="object-contain object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
