import Image from "next/image";
import calculus from "../../../public/calculus-new.png";
import { FadeIn } from "./FadeIn";

export function Quote() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--color-persimmon)] text-[color:var(--color-ivory)]">
      {/* Dark calculus image — anchored to viewport right at every width on md+.
          Provides the dark "card" contrast against the persimmon section. */}
      <div className="relative aspect-[16/9] w-full overflow-hidden md:absolute md:inset-y-0 md:right-0 md:left-[50%] md:aspect-auto md:h-auto md:w-auto lg:left-[58.333%]">
        <Image
          src={calculus}
          alt="Backpropagation equations, a small neural network diagram, and copper waves on a dark research notebook"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 md:grid-cols-12">
        <FadeIn className="px-6 py-14 sm:px-10 md:col-span-5 md:py-20 md:self-center">
          <blockquote>
            <p
              className="font-display text-[clamp(28px,3.6vw,48px)] leading-[1.1] tracking-[-0.005em]"
              style={{ textWrap: "balance" }}
            >
              &ldquo;What I cannot create,
              <br /> I do not understand.&rdquo;
            </p>
            <footer className="mt-6 flex items-center gap-3 text-[14px] text-[color:var(--color-ivory)]/80">
              <span className="h-px w-6 bg-[color:var(--color-ivory)]/70" />
              Richard Feynman
            </footer>
          </blockquote>
        </FadeIn>
      </div>
    </section>
  );
}
