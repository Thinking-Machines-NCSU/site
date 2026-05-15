import Image from "next/image";
import Link from "next/link";

const footerNav = [
  { label: "Home", href: "/" },
  { label: "Team", href: "#team" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
  { label: "Projects", href: "#projects" },
];

// Small abstract neuron mark drawn inline so it crisp-renders and theme-tints.
function NeuronMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="64"
      height="64"
      fill="none"
      stroke="#b66d28"
      strokeWidth="0.8"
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
    <footer className="border-t border-[color:var(--color-line)]/60">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-10 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between md:py-12">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/TMNewLogo.png" alt="" width={40} height={40} />
          <span className="font-display text-[14px] leading-[1.05] tracking-[0.02em] text-[color:var(--color-ink)]">
            THINKING
            <br />
            MACHINES
          </span>
        </Link>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-9 gap-y-3 text-[14px] text-[color:var(--color-ink-mute)]">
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

        <div className="flex items-center gap-5">
          <div className="text-right text-[13px] leading-[1.5]">
            <div className="text-[color:var(--color-ink-mute)]">Curious minds.</div>
            <div className="text-[color:var(--color-persimmon)]">
              Neural systems. Real impact.
            </div>
          </div>
          <NeuronMark />
        </div>
      </div>
    </footer>
  );
}
