"use client";

import { LuArrowUpRight, LuMail } from "react-icons/lu";
import { GlassButton } from "@/components/liquid-glass";
import Reveal from "@/components/Reveal";
import { about, profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-24 py-28 text-center sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-30vw] inset-y-0 -z-10"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 28% 40% at 40% 55%, var(--glow-2), transparent 70%)",
            "radial-gradient(ellipse 26% 36% at 60% 50%, var(--glow-1), transparent 70%)",
          ].join(", "),
        }}
      />
      <Reveal>
        <h2 id="contact-title" className="text-[44px] leading-[1.04] font-semibold tracking-[-0.035em] sm:text-7xl">
          Let&apos;s build <span className="text-gradient">something great.</span>
        </h2>
      </Reveal>
      <Reveal delay={100}>
        <p className="text-muted-text mx-auto mt-6 max-w-xl text-lg sm:text-xl">{about[2]}</p>
      </Reveal>
      <Reveal delay={200} className="mt-10 flex flex-wrap justify-center gap-3">
        <GlassButton asChild material="tinted" size="lg" icon={<LuMail />} iconPosition="start" className="bg-accent text-white">
          <a href={profile.email}>Email me</a>
        </GlassButton>
        <GlassButton asChild size="lg" icon={<LuArrowUpRight />}>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
        </GlassButton>
      </Reveal>
    </section>
  );
}
