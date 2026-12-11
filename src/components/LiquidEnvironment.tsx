"use client";

import { useEffect, useRef } from "react";
import { startLiquidGlass } from "./liquidGlass";

function supportsRefraction() {
  if (typeof window === "undefined") return false;
  // SVG filters inside backdrop-filter currently render only in Chromium.
  const nav = navigator as Navigator & { userAgentData?: unknown };
  return (
    Boolean(nav.userAgentData) &&
    CSS.supports("backdrop-filter", "url(#a) blur(1px)")
  );
}

export default function LiquidEnvironment() {
  const defsRef = useRef<SVGDefsElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    let stopGlass: (() => void) | undefined;
    if (supportsRefraction() && defsRef.current) {
      root.classList.add("liquid-ok");
      stopGlass = startLiquidGlass(defsRef.current);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const ambient = document.getElementById("ambient");

    // Pointer: move the ambient light and the specular highlight on glass.
    let frame = 0;
    let lastEvent: PointerEvent | null = null;
    const onMove = (e: PointerEvent) => {
      lastEvent = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const ev = lastEvent;
        if (!ev) return;
        if (ambient && fine.matches && !reduce.matches) {
          ambient.style.setProperty("--cx", `${ev.clientX}px`);
          ambient.style.setProperty("--cy", `${ev.clientY}px`);
        }
        const target = (ev.target as Element | null)?.closest?.(".glass");
        if (target instanceof HTMLElement) {
          const r = target.getBoundingClientRect();
          target.style.setProperty("--mx", `${ev.clientX - r.left}px`);
          target.style.setProperty("--my", `${ev.clientY - r.top}px`);
        }
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Reveal-on-scroll for anything marked .reveal
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      io.disconnect();
      stopGlass?.();
    };
  }, []);

  return (
    <>
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="absolute pointer-events-none"
        style={{ position: "absolute" }}
      >
        <defs ref={defsRef} />
      </svg>

      <div id="ambient" className="ambient" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="caustics" />
        <div className="cursor-light" />
        <div className="grain" />
      </div>
    </>
  );
}
