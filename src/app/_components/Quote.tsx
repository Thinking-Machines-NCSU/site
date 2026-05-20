import Image from "next/image";
import calculus from "../../../public/calculus-new.png";
import { FadeIn } from "./FadeIn";
import { Panel } from "./Panel";

export function Quote() {
  return (
    <Panel
      tone="persimmon"
      kicker="Manifesto"
      textured
      media={
        <Image
          src={calculus}
          alt="Backpropagation equations, a small neural network diagram, and copper waves on a dark research notebook"
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-[20%_center]"
        />
      }
    >
      <blockquote>
        <FadeIn
          variant="blur"
          delay={150}
          as="p"
          className="font-display text-[clamp(32px,5.2vw,64px)] leading-[1.1] tracking-[-0.01em]"
        >
          <span style={{ textWrap: "balance" }}>
            &ldquo;What I cannot create, I do not understand.&rdquo;
          </span>
        </FadeIn>
        <FadeIn
          variant="fade"
          delay={550}
          as="footer"
          className="mt-7 flex items-center gap-3 text-[14px] text-[color:var(--panel-mute)]"
        >
          <span className="h-px w-8 bg-[color:var(--panel-rule)]" />
          Richard Feynman
        </FadeIn>
      </blockquote>
    </Panel>
  );
}
