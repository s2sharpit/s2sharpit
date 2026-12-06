"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { LuBriefcase, LuFolderGit2, LuMoon, LuSun, LuUser, LuWrench } from "react-icons/lu";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import Glass from "@/components/Glass";
import { sections, type SectionId } from "@/data/portfolio";

const icons: Record<SectionId, React.ReactNode> = {
  about: <LuUser />,
  experience: <LuBriefcase />,
  projects: <LuFolderGit2 />,
  skills: <LuWrench />,
};

const options = sections.map((id) => ({
  value: id,
  icon: icons[id],
  "aria-label": id,
  label: <span className="hidden capitalize sm:inline">{id}</span>,
}));

export default function GlassNav() {
  const [active, setActive] = useState<SectionId | null>(null);
  // false on the server, true in the browser: the theme is only known after hydration.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const { resolvedTheme, setTheme } = useTheme();

  // Scroll spy: the section crossing the upper middle of the viewport is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: SectionId) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const dark = resolvedTheme !== "light";

  return (
    <Glass
      className="fixed top-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full p-1.5 sm:top-6"
    >
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          setActive(null);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="font-display flex h-8 items-center px-3 text-lg font-bold tracking-tight"
        aria-label="Back to top"
      >
        TS<span className="text-accent">.</span>
      </a>
      <GlassTabs
        aria-label="Sections"
        value={active}
        onValueChange={go}
        options={options}
        highlightClassName="bg-white/80 dark:bg-white/15"
        className="bg-transparent! dark:bg-transparent!"
      />
      {mounted ? (
        <GlassButton
          size="sm"
          className="size-8 px-0!"
          aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
          onClick={() => setTheme(dark ? "light" : "dark")}
        >
          {dark ? <LuSun /> : <LuMoon />}
        </GlassButton>
      ) : (
        <span className="size-8" />
      )}
    </Glass>
  );
}
