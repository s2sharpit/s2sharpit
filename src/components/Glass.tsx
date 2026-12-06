"use client";

import { GlassCard, type GlassCardProps } from "@/components/liquid-glass";

// The site's glass: clearer than the library default (less tint) so the aurora shows through,
// with a heavier frost so text stays readable on any colour behind it.
export const TINT = 0.5;
export const BLUR = 12;

export default function Glass(props: GlassCardProps) {
  return <GlassCard tint={TINT} blur={BLUR} {...props} />;
}
