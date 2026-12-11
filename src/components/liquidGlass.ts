/**
 * Per-surface liquid glass refraction.
 *
 * For each `.glass-refract` element we draw a displacement map that matches
 * its exact size and corner radius: flat in the middle, curving hard inside a
 * thin bezel at the rim, like the edge of a thick glass lens. The map feeds an
 * SVG filter used by `backdrop-filter`, so whatever sits behind the panel is
 * bent at its edges while the centre stays clear.
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const cache = new Map<string, string>(); // key -> filter id

type Options = { bezel: number; strength: number; dispersion: number };

function roundedRectSdf(
  x: number,
  y: number,
  hw: number,
  hh: number,
  r: number,
) {
  const qx = Math.abs(x) - (hw - r);
  const qy = Math.abs(y) - (hh - r);
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  return Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
}

function drawMap(w: number, h: number, radius: number, bezel: number) {
  // Half resolution is plenty: the map is smooth and gets scaled back up.
  const s = 0.5;
  const cw = Math.max(2, Math.round(w * s));
  const ch = Math.max(2, Math.round(h * s));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const img = ctx.createImageData(cw, ch);
  const d = img.data;
  const hw = w / 2;
  const hh = h / 2;
  const r = Math.min(radius, hw, hh);
  const b = Math.min(bezel, hw, hh);

  for (let j = 0; j < ch; j++) {
    for (let i = 0; i < cw; i++) {
      const x = (i + 0.5) / s - hw;
      const y = (j + 0.5) / s - hh;
      const sdf = roundedRectSdf(x, y, hw, hh, r);
      const dist = -sdf; // distance inside the edge
      let dx = 0;
      let dy = 0;
      if (dist < b) {
        // Outward normal from the SDF gradient
        const nx =
          roundedRectSdf(x + 1, y, hw, hh, r) - roundedRectSdf(x - 1, y, hw, hh, r);
        const ny =
          roundedRectSdf(x, y + 1, hw, hh, r) - roundedRectSdf(x, y - 1, hw, hh, r);
        const len = Math.hypot(nx, ny) || 1;
        // Convex "squircle" bezel profile: gentle inside, steep at the rim
        const t = Math.min(Math.max(1 - dist / b, 0), 1);
        const m = 1 - Math.sqrt(1 - t * t * t * t);
        // Pull the backdrop inwards, so the rim shows compressed, magnified light
        dx = (-nx / len) * m;
        dy = (-ny / len) * m;
      }
      const k = (j * cw + i) * 4;
      d[k] = Math.round(128 + dx * 127);
      d[k + 1] = Math.round(128 + dy * 127);
      d[k + 2] = 128;
      d[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function ensureFilter(
  defs: SVGDefsElement,
  w: number,
  h: number,
  radius: number,
  { bezel, strength, dispersion }: Options,
) {
  const key = `${w}x${h}r${radius}b${bezel}s${strength}d${dispersion}`;
  const existing = cache.get(key);
  if (existing) return existing;

  const href = drawMap(w, h, radius, bezel);
  if (!href) return null;
  const id = `lg-${cache.size}`;

  const filter = document.createElementNS(SVG_NS, "filter");
  filter.setAttribute("id", id);
  filter.setAttribute("x", "0");
  filter.setAttribute("y", "0");
  filter.setAttribute("width", String(w));
  filter.setAttribute("height", String(h));
  filter.setAttribute("filterUnits", "userSpaceOnUse");
  filter.setAttribute("primitiveUnits", "userSpaceOnUse");
  filter.setAttribute("color-interpolation-filters", "sRGB");

  const feImage = document.createElementNS(SVG_NS, "feImage");
  feImage.setAttribute("href", href);
  feImage.setAttribute("x", "0");
  feImage.setAttribute("y", "0");
  feImage.setAttribute("width", String(w));
  feImage.setAttribute("height", String(h));
  feImage.setAttribute("preserveAspectRatio", "none");
  feImage.setAttribute("result", "map");
  filter.appendChild(feImage);

  const displace = (scale: number, result: string) => {
    const el = document.createElementNS(SVG_NS, "feDisplacementMap");
    el.setAttribute("in", "SourceGraphic");
    el.setAttribute("in2", "map");
    el.setAttribute("scale", String(scale));
    el.setAttribute("xChannelSelector", "R");
    el.setAttribute("yChannelSelector", "G");
    el.setAttribute("result", result);
    filter.appendChild(el);
  };

  if (dispersion > 0) {
    // Split channels slightly for a prism fringe on the rim
    const channels: [string, string][] = [
      ["dR", "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"],
      ["dG", "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"],
      ["dB", "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"],
    ];
    channels.forEach(([name], i) =>
      displace(strength * (1 + (i - 1) * dispersion), name),
    );
    channels.forEach(([name, values]) => {
      const cm = document.createElementNS(SVG_NS, "feColorMatrix");
      cm.setAttribute("in", name);
      cm.setAttribute("type", "matrix");
      cm.setAttribute("values", values);
      cm.setAttribute("result", `${name}c`);
      filter.appendChild(cm);
    });
    const b1 = document.createElementNS(SVG_NS, "feBlend");
    b1.setAttribute("in", "dRc");
    b1.setAttribute("in2", "dGc");
    b1.setAttribute("mode", "screen");
    b1.setAttribute("result", "rg");
    filter.appendChild(b1);
    const b2 = document.createElementNS(SVG_NS, "feBlend");
    b2.setAttribute("in", "rg");
    b2.setAttribute("in2", "dBc");
    b2.setAttribute("mode", "screen");
    filter.appendChild(b2);
  } else {
    displace(strength, "out");
  }

  defs.appendChild(filter);
  cache.set(key, id);
  return id;
}

function optionsFor(el: HTMLElement): Options {
  const isLens = el.classList.contains("glass-lens");
  const h = el.offsetHeight;
  return {
    bezel: isLens ? Math.round(h * 0.45) : Math.min(28, Math.round(h * 0.25)),
    strength: isLens ? 30 : 46,
    dispersion: isLens || el.dataset.dispersion !== undefined ? 0.12 : 0,
  };
}

export function startLiquidGlass(defs: SVGDefsElement) {
  const timers = new Map<HTMLElement, number>();

  const apply = (el: HTMLElement) => {
    const w = Math.round(el.offsetWidth);
    const h = Math.round(el.offsetHeight);
    if (w < 4 || h < 4) return;
    const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    const id = ensureFilter(defs, w, h, radius, optionsFor(el));
    if (!id) return;
    const blur = el.classList.contains("glass-lens") ? 0.5 : 2.5;
    const value = `url(#${id}) blur(${blur}px) saturate(165%) brightness(1.04)`;
    el.style.setProperty("backdrop-filter", value);
    el.style.setProperty("-webkit-backdrop-filter", value);
  };

  // Debounced so springy width animations only rebuild once they settle
  const schedule = (el: HTMLElement) => {
    window.clearTimeout(timers.get(el));
    timers.set(el, window.setTimeout(() => apply(el), 90));
  };

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) schedule(entry.target as HTMLElement);
  });

  const els = Array.from(document.querySelectorAll<HTMLElement>(".glass-refract"));
  els.forEach((el) => {
    apply(el);
    ro.observe(el);
  });

  return () => {
    ro.disconnect();
    timers.forEach((t) => window.clearTimeout(t));
  };
}
