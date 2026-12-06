"use client";

import { LuArrowUpRight } from "react-icons/lu";
import { GlassButton } from "@/components/liquid-glass";
import ProfileAvatar from "@/components/ProfileAvatar";
import SocialIcon from "@/components/SocialIcon";
import { profile, socials } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92svh] flex-col items-center justify-center pt-28 pb-16 text-center">
      {/* A soft glow of colour: the glass chrome has something to bend before the content scrolls under it. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[-30vw] top-0 -z-10 h-full"
        style={{
          backgroundImage: [
            "radial-gradient(ellipse 30% 35% at 35% 40%, var(--glow-1), transparent 70%)",
            "radial-gradient(ellipse 28% 32% at 62% 36%, var(--glow-2), transparent 70%)",
            "radial-gradient(ellipse 26% 28% at 50% 70%, var(--glow-3), transparent 70%)",
          ].join(", "),
        }}
      />

      <div className="rise" style={{ "--rise-delay": "0ms" } as React.CSSProperties}>
        <ProfileAvatar src={profile.avatar} alt={profile.name} />
      </div>

      <div className="rise" style={{ "--rise-delay": "80ms" } as React.CSSProperties}>
        <h1 className="mt-7 text-xl font-semibold tracking-tight sm:text-2xl">{profile.name}</h1>
      </div>

      <div className="rise" style={{ "--rise-delay": "160ms" } as React.CSSProperties}>
        <p className="mt-3 text-[44px] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-7xl md:text-[88px]">
          {profile.headline[0]}
          <br />
          <span className="text-gradient">{profile.headline[1]}</span>
        </p>
      </div>

      <div className="rise" style={{ "--rise-delay": "240ms" } as React.CSSProperties}>
        <p className="text-muted-text mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty sm:text-xl">
          {profile.intro}
        </p>
      </div>

      <div className="rise mt-9 flex flex-col items-center gap-5" style={{ "--rise-delay": "320ms" } as React.CSSProperties}>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlassButton asChild material="tinted" size="lg" icon={<LuArrowUpRight />} className="bg-accent text-white">
            <a href={profile.cv} target="_blank" rel="noopener noreferrer">
              View résumé
            </a>
          </GlassButton>
          <GlassButton asChild size="lg">
            <a href="#contact">Get in touch</a>
          </GlassButton>
        </div>
        <ul className="flex items-center gap-2" aria-label="Social links">
          {socials.map((s) => (
            <li key={s.key}>
              <GlassButton asChild size="md" className="size-10 px-0!">
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <SocialIcon name={s.key} />
                </a>
              </GlassButton>
            </li>
          ))}
        </ul>
      </div>

      <div className="rise" style={{ "--rise-delay": "400ms" } as React.CSSProperties}>
        <p className="text-muted-text mt-10 text-sm">
          <span className="relative mr-2 inline-flex size-2 align-middle">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-green-500" />
          </span>
          {profile.availability}
          <span className="block sm:inline">
            <span className="hidden sm:inline"> · </span>
            {profile.location}
          </span>
        </p>
      </div>
    </section>
  );
}
