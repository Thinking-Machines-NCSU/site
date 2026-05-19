import Image from "next/image";
import calculus from "../../../public/calculus-new.png";
import { FadeIn } from "./FadeIn";

export function Quote() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--color-background)] text-[color:var(--color-ink)]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 md:grid-cols-12 md:items-stretch">
        <FadeIn className="px-6 py-14 sm:px-10 md:col-span-5 md:py-16 md:self-center">
          <blockquote>
            <p
              className="font-display text-[clamp(28px,3.6vw,48px)] leading-[1.1] tracking-[-0.005em]"
              style={{ textWrap: "balance" }}
            >
              &ldquo;What I cannot create,
              <br /> I do not understand.&rdquo;
            </p>
            <footer className="mt-6 flex items-center gap-3 text-[14px] text-[color:var(--color-ink-mute)]">
              <span className="h-px w-6 bg-[color:var(--color-copper)]" />
              Richard Feynman
            </footer>
          </blockquote>
        </FadeIn>

        {/* calculus-new is a dark image; sits on the cream section as a contrasting visual element.
            On md+, absolutely fills the row top-to-bottom and bleeds past the right viewport edge. */}
        <div className="relative md:col-span-7">
          <div className="relative aspect-[16/9] w-full overflow-hidden md:absolute md:inset-y-0 md:left-0 md:right-[-6vw] md:aspect-auto md:h-auto md:w-auto lg:right-[-10vw]">
            <Image
              src={calculus}
              alt="Backpropagation equations, a small neural network diagram, and copper waves on a dark research notebook"
              fill
              sizes="(min-width: 768px) 65vw, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
