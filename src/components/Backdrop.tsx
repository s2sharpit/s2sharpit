"use client";

import { useEffect, useRef } from "react";

// The page's background: soft glows of colour pinned to the viewport, which drift, grow and
// trade places as the page scrolls, so the colour shifts from one section to the next (as on
// Apple's product pages). The glass chrome always has colour to bend.
//
// Each glow is a plain radial gradient (the glass engine can repaint it as its backdrop),
// moved with `transform` only, from a single scroll listener, one write per frame. Reduced
// motion: the glows stay where they start.

type Glow = {
  color: string;
  /** Its centre at the top, the middle and the bottom of the page, in % of the viewport. */
  path: [[number, number], [number, number], [number, number]];
  /** Diameter, in vmax. */
  size: number;
  /** Scale at the top and at the bottom of the page. */
  scale: [number, number];
  /** Opacity at the top, in the middle and at the bottom of the page. */
  fade: [number, number, number];
};

// Every glow takes its own way down the page, so they cross but never pile up in one place.
const glows: Glow[] = [
  { color: "var(--glow-1)", path: [[18, 22], [82, 62], [28, 78]], size: 70, scale: [1, 1.2], fade: [1, 0.85, 1] },
  { color: "var(--glow-2)", path: [[84, 30], [18, 38], [76, 26]], size: 64, scale: [1, 0.9], fade: [1, 1, 0.95] },
  { color: "var(--glow-3)", path: [[50, 95], [60, 12], [18, 40]], size: 72, scale: [0.9, 1.15], fade: [0.8, 0.7, 0.9] },
  { color: "var(--glow-4)", path: [[75, 75], [35, 85], [82, 88]], size: 60, scale: [0.8, 1.1], fade: [0, 1, 0.5] },
];

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Eased, so each leg of the drift starts and settles softly. */
const ease = (t: number) => t * t * (3 - 2 * t);
/** Through three values: a at 0, b at 0.5, c at 1, easing in and out of each. */
const lerp3 = ([a, b, c]: [number, number, number], t: number) =>
  t < 0.5 ? lerp(a, b, ease(t * 2)) : lerp(b, c, ease((t - 0.5) * 2));

export default function Backdrop() {
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const t = reduced.matches || max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
      glows.forEach((g, i) => {
        const el = refs.current[i];
        if (!el) return;
        const [start, mid, end] = g.path;
        const x = lerp3([start[0], mid[0], end[0]], t) - start[0];
        const y = lerp3([start[1], mid[1], end[1]], t) - start[1];
        el.style.transform = `translate3d(${x}vw, ${y}vh, 0) scale(${lerp(g.scale[0], g.scale[1], t)})`;
        el.style.opacity = String(lerp3(g.fade, t));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    paint();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  // `h-lvh`: the largest viewport, so the backdrop doesn't jump when a phone's address bar moves.
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden">
      {glows.map((g, i) => (
        <div
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="absolute will-change-transform"
          style={{
            left: `calc(${g.path[0][0]}% - ${g.size / 2}vmax)`,
            top: `calc(${g.path[0][1]}% - ${g.size / 2}vmax)`,
            width: `${g.size}vmax`,
            height: `${g.size}vmax`,
            backgroundImage: `radial-gradient(closest-side, ${g.color}, transparent)`,
            opacity: g.fade[0],
            transform: `scale(${g.scale[0]})`,
          }}
        />
      ))}
    </div>
  );
}
