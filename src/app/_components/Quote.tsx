import Image from "next/image";
import calculus from "../../../public/calculus-no-bg-full-resolution.png";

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

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-x-8 gap-y-10 px-6 py-16 sm:px-10 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <blockquote>
            <p className="font-display text-[clamp(32px,4.5vw,56px)] leading-[1.08] tracking-[-0.005em]">
              &ldquo;What I cannot create,
              <br /> I do not understand.&rdquo;
            </p>
            <footer className="mt-6 flex items-center gap-3 text-[14px] text-[color:var(--color-sand)]/80">
              <span className="h-px w-6 bg-[color:var(--color-gold)]" />
              Richard Feynman
            </footer>
          </blockquote>
        </div>

        {/* Transparent calculus banner — 3:1 ratio, bleeds to the right page edge */}
        <div className="relative md:col-span-7">
          <div className="relative mr-[-6vw] aspect-[3/1] w-[calc(100%+6vw)] md:mr-[-12vw] md:w-[calc(100%+12vw)] lg:mr-[-8vw] lg:w-[calc(100%+8vw)]">
            <Image
              src={calculus}
              alt="Backpropagation equations and a tiny neural network sketched in copper on a dark research notebook"
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-contain object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
