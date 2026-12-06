"use client";

import { LuArrowUpRight, LuMapPin } from "react-icons/lu";
import { GlassBadge, GlassButton } from "@/components/liquid-glass";
import Glass from "@/components/Glass";
import ProfileAvatar from "@/components/ProfileAvatar";
import SocialIcon from "@/components/SocialIcon";
import { profile, socials } from "@/data/portfolio";

export default function Hero() {
  return (
    <Glass id="top" className="rounded-[36px] p-7 sm:p-10">
      <div className="animate-fade-up flex flex-col gap-8 sm:flex-row sm:items-center">
        <ProfileAvatar src={profile.avatar} alt={profile.name} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow">{profile.role}</p>
            <GlassBadge className="w-36 bg-emerald-500 text-white">
              Open to new roles
            </GlassBadge>
          </div>
          <h1 className="font-display mt-2 text-5xl leading-[0.95] font-semibold tracking-tight sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed italic opacity-75 sm:text-lg">
            {profile.tagline}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-sm opacity-60">
            <LuMapPin className="size-3.5" /> {profile.location}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <GlassButton
          asChild
          material="tinted"
          size="lg"
          icon={<LuArrowUpRight />}
          className="bg-accent text-white"
        >
          <a href={profile.cv} target="_blank" rel="noopener noreferrer">
            Résumé
          </a>
        </GlassButton>
        <div className="flex gap-2">
          {socials.map((s) => (
            <GlassButton
              key={s.key}
              asChild
              size="lg"
              className="size-12 px-0! [&_svg]:size-5!"
            >
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
              >
                <SocialIcon name={s.key} />
              </a>
            </GlassButton>
          ))}
        </div>
      </div>
    </Glass>
  );
}
