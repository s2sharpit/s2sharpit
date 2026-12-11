"use client";

import { useEffect } from "react";

/**
 * Edge displacement map. Red encodes horizontal offset, green vertical.
 * Mid-grey (128) is "no bend"; values ramp towards the rims so the glass
 * refracts strongest at its edges, like a thick slab of liquid.
 */
function edgeMap(rim: number) {
  const a = rim;
  const b = 1 - rim;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200' preserveAspectRatio='none'><defs><linearGradient id='r' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='rgb(0,0,0)'/><stop offset='${a}' stop-color='rgb(128,0,0)'/><stop offset='${b}' stop-color='rgb(128,0,0)'/><stop offset='1' stop-color='rgb(255,0,0)'/></linearGradient><linearGradient id='g' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='rgb(0,0,0)'/><stop offset='${a}' stop-color='rgb(0,128,0)'/><stop offset='${b}' stop-color='rgb(0,128,0)'/><stop offset='1' stop-color='rgb(0,255,0)'/></linearGradient></defs><rect width='200' height='200' fill='url(#r)'/><rect width='200' height='200' fill='url(#g)' style='mix-blend-mode:screen'/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const SOFT_MAP = edgeMap(0.12);
const LENS_MAP = edgeMap(0.32);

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
  useEffect(() => {
    const root = document.documentElement;
    if (supportsRefraction()) root.classList.add("liquid-ok");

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
        <defs>
          {/* Soft slab: gentle bend at the rims, used by cards and panels */}
          <filter
            id="liquid-soft"
            x="0"
            y="0"
            width="1"
            height="1"
            primitiveUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={SOFT_MAP}
              x="0"
              y="0"
              width="1"
              height="1"
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale="-0.06"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>

          {/* Lens: thick droplet with a touch of chromatic dispersion */}
          <filter
            id="liquid-lens"
            x="0"
            y="0"
            width="1"
            height="1"
            primitiveUnits="objectBoundingBox"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={LENS_MAP}
              x="0"
              y="0"
              width="1"
              height="1"
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-0.22" xChannelSelector="R" yChannelSelector="G" result="dR" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-0.25" xChannelSelector="R" yChannelSelector="G" result="dG" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="-0.28" xChannelSelector="R" yChannelSelector="G" result="dB" />
            <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
            <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g" />
            <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
            <feBlend in="r" in2="g" mode="screen" result="rg" />
            <feBlend in="rg" in2="b" mode="screen" />
          </filter>
        </defs>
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
