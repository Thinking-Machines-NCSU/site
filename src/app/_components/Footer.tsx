import Image from "next/image";
import Link from "next/link";

const footerNav = [
  { label: "Home", href: "/" },
  { label: "Team", href: "#team" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
  { label: "Projects", href: "#projects" },
];

function NeuronMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="28"
      height="28"
      fill="none"
      stroke="#b66d28"
      strokeWidth="0.9"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="6" />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        const r1 = 9;
        const r2 = 26 + (i % 3) * 2;
        const x1 = 32 + Math.cos(a) * r1;
        const y1 = 32 + Math.sin(a) * r1;
        const x2 = 32 + Math.cos(a) * r2;
        const y2 = 32 + Math.sin(a) * r2;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} opacity="0.65" />
            <circle cx={x2} cy={y2} r="1.2" fill="#b66d28" stroke="none" />
          </g>
        );
      })}
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-copper)]/15 bg-[color:var(--color-background)]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8 md:px-10 lg:px-14">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/TMNewLogo.png" alt="" width={24} height={24} />
          <span className="font-link text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink)]">
            Thinking Machines
          </span>
        </Link>

        <p className="font-link text-[10px] uppercase tracking-[0.14em] text-[color:var(--color-ink-mute)]">
          NCSU &middot; Curious minds, neural systems.
        </p>

        <nav aria-label="Footer">
          <ul className="font-link flex flex-wrap items-center gap-x-6 text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ink-mute)]">
            {footerNav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[color:var(--color-ink)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <NeuronMark />
      </div>
    </footer>
  );
}
