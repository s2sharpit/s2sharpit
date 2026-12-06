// The colourful backdrop the glass bends. It is pinned to the viewport and built from plain
// radial and linear gradients, which the glass engine's DOM snapshot can repaint as a texture.
// The faint grid gives the refraction at each glass rim something sharp to bend.
export default function AuroraBackground() {
  return (
    <div aria-hidden className="aurora pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 45% 40% at 12% 18%, var(--blob-1), transparent 70%)",
            "radial-gradient(ellipse 40% 45% at 88% 22%, var(--blob-2), transparent 70%)",
            "radial-gradient(ellipse 50% 40% at 78% 85%, var(--blob-3), transparent 70%)",
            "radial-gradient(ellipse 40% 35% at 18% 82%, var(--blob-4), transparent 70%)",
          ].join(", "),
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
    </div>
  );
}
