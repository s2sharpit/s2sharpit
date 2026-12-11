"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { LuSun, LuMoon } from "react-icons/lu";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
];

export default function Dock() {
  const [active, setActive] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [lens, setLens] = useState({ x: 0, w: 0, visible: false });
  const lensRef = useRef<HTMLLIElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const { resolvedTheme, setTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    const hero = document.getElementById("top");
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(null);
      },
      { rootMargin: "0px 0px -60% 0px" },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  // Move the glass lens under the active item
  useLayoutEffect(() => {
    const measure = () => {
      const el = active ? itemRefs.current[active] : null;
      if (!el) {
        setLens((l) => ({ ...l, visible: false }));
        return;
      }
      setLens({ x: el.offsetLeft, w: el.offsetWidth, visible: true });
    };
    measure();
    const lensEl = lensRef.current;
    if (lensEl) {
      lensEl.classList.remove("is-stretching");
      void lensEl.offsetWidth;
      lensEl.classList.add("is-stretching");
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  const isDark = resolvedTheme !== "light";

  return (
    <div className="fixed inset-x-0 bottom-5 sm:bottom-auto sm:top-5 z-40 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Sections"
        className="glass glass-refract pointer-events-auto flex items-center gap-1 p-1.5 [--radius:9999px]"
      >
        <a
          href="#top"
          onClick={(e) => go(e, "top")}
          className="hidden sm:grid place-items-center h-9 w-9 rounded-full font-display text-lg font-semibold text-foreground/90 hover:text-accent transition-colors"
          aria-label="Back to top"
        >
          TS
        </a>
        <span className="hidden sm:block h-5 w-px bg-border mx-1" />

        <ul className="relative flex items-center">
          {/* Sliding liquid lens */}
          <li
            aria-hidden="true"
            ref={lensRef}
            className={`glass glass-lens glass-refract dock-lens absolute left-0 top-0 h-full [--radius:9999px] ${
              lens.visible ? "opacity-100" : "opacity-0"
            }`}
            style={{
              width: lens.w,
              transform: `translateX(${lens.x}px)`,
              transition: lens.visible
                ? undefined
                : "opacity 0.3s ease, transform 0.75s var(--spring-bouncy), width 0.75s var(--spring-bouncy)",
            }}
          />
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li
                key={id}
                className="relative"
                ref={(el) => {
                  itemRefs.current[id] = el;
                }}
              >
                <a
                  href={`#${id}`}
                  onClick={(e) => go(e, id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`block px-3 sm:px-4 py-2 text-[13px] font-medium rounded-full transition-all duration-500 ${
                    isActive
                      ? "text-foreground scale-[1.06]"
                      : "text-muted-text hover:text-foreground"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        <span className="h-5 w-px bg-border mx-1" />

        {mounted ? (
          <button
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="relative grid place-items-center h-9 w-9 rounded-full text-muted-text hover:text-accent transition-colors cursor-pointer"
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          >
            {isDark ? (
              <LuSun className="h-[18px] w-[18px] transition-transform duration-700 hover:rotate-90" />
            ) : (
              <LuMoon className="h-[18px] w-[18px] transition-transform duration-700 hover:-rotate-12" />
            )}
          </button>
        ) : (
          <span className="h-9 w-9" />
        )}
      </nav>
    </div>
  );
}
