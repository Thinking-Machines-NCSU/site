import Image from "next/image";
import calculus from "../../../public/calculus-no-bg-full-resolution.png";
import { FadeIn } from "./FadeIn";

export function Quote() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--color-ink)] text-[color:var(--color-ivory)]">
      {/* Faint grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #db9d2e 1px, transparent 1px), linear-gradient(to bottom, #db9d2e 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-x-8 gap-y-10 px-6 py-20 sm:px-10 md:grid-cols-12 md:py-24">
        <FadeIn className="md:col-span-7">
          <blockquote>
            <p
              className="font-display text-[clamp(28px,3.6vw,48px)] leading-[1.1] tracking-[-0.005em]"
              style={{ textWrap: "balance" }}
            >
              &ldquo;What I cannot create,
              <br /> I do not understand.&rdquo;
            </p>
            <footer className="mt-6 flex items-center gap-3 text-[14px] text-[color:var(--color-sand)]/80">
              <span className="h-px w-6 bg-[color:var(--color-gold)]" />
              Richard Feynman
            </footer>
          </blockquote>
        </FadeIn>

        {/* Transparent calculus banner — bleeds to the right page edge */}
        <div className="relative md:col-span-5">
          <div className="relative mr-[-6vw] aspect-[3/1] w-[calc(100%+6vw)] md:mr-[-12vw] md:w-[calc(100%+12vw)] lg:mr-[-8vw] lg:w-[calc(100%+8vw)]">
            <Image
              src={calculus}
              alt="Backpropagation equations and a tiny neural network sketched in copper on a dark research notebook"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-contain object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
