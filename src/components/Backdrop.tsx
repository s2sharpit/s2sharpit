// The page's background: soft glows of colour pinned to the viewport, so they stay put while
// the content scrolls over them, and the glass chrome always has colour to bend. Plain radial
// gradients, which the glass engine can repaint as its backdrop. `h-lvh`: the largest viewport,
// so it doesn't jump when a phone's address bar shows or hides.
export default function Backdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh"
      style={{
        backgroundImage: [
          "radial-gradient(ellipse 45% 40% at 18% 22%, var(--glow-1), transparent 70%)",
          "radial-gradient(ellipse 40% 42% at 84% 30%, var(--glow-2), transparent 70%)",
          "radial-gradient(ellipse 50% 38% at 50% 92%, var(--glow-3), transparent 70%)",
        ].join(", "),
      }}
    />
  );
}
