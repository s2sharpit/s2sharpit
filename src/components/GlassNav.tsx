"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { LuBriefcase, LuFolderGit2, LuMoon, LuSparkles, LuSun, LuWrench } from "react-icons/lu";
import { GlassButton, GlassTabs } from "@/components/liquid-glass";
import Glass from "@/components/Glass";
import { sections, type SectionId } from "@/data/portfolio";

const tabs: Record<SectionId, { label: string; icon: React.ReactNode }> = {
  about: { label: "Highlights", icon: <LuSparkles /> },
  experience: { label: "Experience", icon: <LuBriefcase /> },
  projects: { label: "Projects", icon: <LuFolderGit2 /> },
  skills: { label: "Skills", icon: <LuWrench /> },
};

const options = sections.map((id) => ({
  value: id,
  icon: <span className="flex sm:hidden">{tabs[id].icon}</span>,
  "aria-label": tabs[id].label,
  label: <span className="hidden sm:inline">{tabs[id].label}</span>,
}));

const noop = () => () => {};

// The floating tab bar: with the buttons, the one thing made of glass. It floats over the
// content and bends it as it scrolls by, as Apple's Liquid Glass does: glass is for the
// controls layer, never for the content itself.
export default function GlassNav() {
  // Always one tab selected, so a change always travels as the glass lens.
  const [active, setActive] = useState<SectionId>("about");
  // false on the server, true in the browser: the theme is only known after hydration.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const { resolvedTheme, setTheme } = useTheme();

  // Scroll spy: the section crossing the upper middle of the viewport is the active one.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-40% 0px -55% 0px" },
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
    <Glass className="glass-chrome fixed inset-x-0 top-3 z-40 mx-auto flex w-max max-w-[calc(100vw-1.5rem)] items-center gap-0.5 rounded-full p-1 sm:top-5 sm:gap-1">
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="hidden h-8 items-center pr-1 pl-3 text-[15px] font-semibold tracking-tight sm:flex"
        aria-label="Back to top"
      >
        TS
      </a>
      <GlassTabs
        aria-label="Sections"
        value={active}
        onValueChange={go}
        options={options}
        // At rest the lens settles into this pill, and the lens takes its colour from it. It must be
        // opaque (the engine ignores alpha, so a translucent black would turn the lens black):
        // Apple's system greys, a quiet step off the glass, as in an iOS tab bar.
        highlightClassName="bg-[#e3e3e8] dark:bg-[#3a3a3c]"
        className="bg-transparent! dark:bg-transparent! max-sm:[&_[role=radio]]:px-4"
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
