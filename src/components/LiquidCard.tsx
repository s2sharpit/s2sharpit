"use client";

import type { ReactNode } from "react";
import { GlassLayer } from "@/components/liquid-glass";
import Reveal from "@/components/Reveal";

// A content card of liquid glass: the same clear glass as the buttons and the tab bar (rim
// light, the bend at the edge, colour split, light that follows the cursor), with no frost.
// No blur is the difference from glassmorphism: the glass bends and lights what is behind it
// rather than smearing it. The tint keeps text readable over the glows.
//
// It reveals on scroll like the rest of the page. The `.tile` look is only the stand-in until
// the glass draws (and the look without WebGL2); once it draws, the glass replaces it.
// The engine applies `dark` only while the tint colour itself is dark (the default black), so
// clear glass on a dark page is a black tint at a low cover, not a white one.
const DARK = { dark: { tint: 0.1, borderColor: "#ffffff", borderAlpha: 0.18 } };

export default function LiquidCard({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={`tile ${className}`} glassHost>
      {/* The glass layer must be the host's first child. */}
      <GlassLayer
        material="clear"
        tint={0.62}
        blur={0}
        swell={false}
        pull={false}
        // Shaded as if it were a button's height, so its rim and bevel match the buttons'
        // whatever the card's size (the engine scales them with the glass's height).
        restHeight={72}
        // On a dark page: clear glass, not a dark fill, with a fine white line inside the rim.
        optics={DARK}
      />
      {children}
    </Reveal>
  );
}
