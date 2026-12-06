"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

// Fades and lifts its content in the first time it scrolls into view, as on apple.com.
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
  glassHost = false,
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  /** Marks it as the host of a liquid-glass layer (its first child). */
  glassHost?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-glass-host={glassHost ? "" : undefined} className={`reveal ${className}`} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
