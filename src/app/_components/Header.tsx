"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "mailto:thinkingmachines-org@ncsu.edu" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const firstLink = sheetRef.current?.querySelector<HTMLElement>("a");
    firstLink?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "bg-[color:var(--color-background)]/90 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-4 sm:px-8 md:px-10 md:py-5 lg:px-14">
        <Link
          href="/"
          aria-label="Thinking Machines — Home"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/TMNewLogo.png"
            alt=""
            width={44}
            height={44}
            priority
            className="shrink-0"
          />
          <span className="font-link text-[12px] uppercase leading-[1.15] tracking-[0.14em] text-[color:var(--color-ink)]">
            THINKING
            <br />
            MACHINES
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="font-link flex items-center gap-8 text-[12px] uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={
                    pathname === item.href
                      ? "relative text-[color:var(--color-ink)] after:absolute after:-bottom-1.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:bg-[color:var(--color-button)]"
                      : "transition-colors hover:text-[color:var(--color-ink)]"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="https://linktr.ee/thinkingmachines"
            className="font-link hidden sm:inline-flex group items-center gap-2 bg-[color:var(--color-button)] px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[color:var(--color-ivory)] shadow-[0_1px_0_rgba(32,33,32,0.08)] transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[color:var(--color-button-hover)] active:translate-y-px"
          >
            Join Thinking Machines
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center border border-[color:var(--color-ink)]/20 text-[color:var(--color-ink)] transition-colors hover:border-[color:var(--color-persimmon)]/60"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M3 3l12 12M15 3L3 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 5h14M2 9h14M2 13h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        ref={sheetRef}
        className={`md:hidden grid overflow-hidden border-t border-[color:var(--color-copper)]/15 transition-[grid-template-rows] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="px-5 py-6 sm:px-8">
            <ul className="font-link flex flex-col gap-5 text-[16px] uppercase tracking-[0.12em]">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`inline-flex items-center gap-3 ${
                      pathname === item.href
                        ? "text-[color:var(--color-ink)]"
                        : "text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-ink)]"
                    }`}
                  >
                    {pathname === item.href && (
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 bg-[color:var(--color-button)]"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="https://linktr.ee/thinkingmachines"
              onClick={() => setOpen(false)}
              className="font-link mt-7 inline-flex w-full items-center justify-center gap-2 bg-[color:var(--color-button)] px-5 py-3 text-[12px] uppercase tracking-[0.14em] text-[color:var(--color-ivory)] sm:hidden"
            >
              Join Thinking Machines
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
