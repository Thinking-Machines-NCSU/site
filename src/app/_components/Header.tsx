import Image from "next/image";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/", active: true },
  { label: "Team", href: "#team" },
  { label: "Events", href: "#events" },
  { label: "Contact", href: "#contact" },
  { label: "Projects", href: "#projects" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-[color:var(--color-background)]/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-5 sm:px-10">
        <Link
          href="/"
          aria-label="Thinking Machines — Home"
          className="flex items-center gap-3"
        >
          <Image
            src="/TMNewLogo.png"
            alt=""
            width={44}
            height={44}
            priority
            className="shrink-0"
          />
          <span className="font-display text-[15px] leading-[1.05] tracking-[0.02em] text-[color:var(--color-ink)]">
            THINKING
            <br />
            MACHINES
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-9 text-[14px] text-[color:var(--color-ink-soft)]">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={
                    item.active
                      ? "relative text-[color:var(--color-ink)] after:absolute after:-bottom-1.5 after:left-1/2 after:h-px after:w-5 after:-translate-x-1/2 after:bg-[color:var(--color-persimmon)]"
                      : "transition-colors hover:text-[color:var(--color-ink)]"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="#"
          className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--color-persimmon)] px-5 py-2.5 text-[13px] font-medium text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#c64812] active:translate-y-px"
        >
          Join Thinking Machines
        </Link>
      </div>
    </header>
  );
}
