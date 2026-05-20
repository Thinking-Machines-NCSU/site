"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

type Variant = "fade" | "blur" | "scale" | "rise";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  variant?: Variant;
}

export function FadeIn({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  variant = "fade",
}: FadeInProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal reveal--${variant} ${visible ? "is-visible" : "is-hidden"} ${className}`}
    >
      {children}
    </Tag>
  );
}
