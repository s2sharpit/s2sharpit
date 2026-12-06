"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { LuBriefcase, LuFolderGit2, LuMoon, LuSparkles, LuSun, LuWrench } from "react-icons/lu";
import { GlassButton, GlassLayer, GlassTabs } from "@/components/liquid-glass";
import { sections, type SectionId } from "@/data/portfolio";

const tabs: Record<SectionId, { label: string; icon: React.ReactNode }> = {
  about: { label: "Highlights", icon: <LuSparkles /> },
  experience: { label: "Experience", icon: <LuBriefcase /> },
  projects: { label: "Projects", icon: <LuFolderGit2 /> },
  skills: { label: "Skills", icon: <LuWrench /> },
};

// On a phone each tab is an icon over a small label, as in an iPhone tab bar; from `sm` up, the label alone.
const options = sections.map((id) => ({
  value: id,
  icon: <span className="flex sm:hidden">{tabs[id].icon}</span>,
  "aria-label": tabs[id].label,
  label: <span className="text-[10px] leading-none font-medium sm:text-[13px] sm:font-semibold">{tabs[id].label}</span>,
}));

const noop = () => () => {};

// Phones get the bar at the bottom, in thumb's reach; from `sm` (640px) up it stays at the top.
const PHONE = "(max-width: 639.98px)";
const subscribePhone = (change: () => void) => {
  const query = matchMedia(PHONE);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};

/** The section whose top has passed 40% of the viewport, lowest first; the first section above them all. */
function sectionInView(): SectionId {
  const line = window.innerHeight * 0.4;
  let current: SectionId = sections[0];
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) current = id;
  }
  return current;
}

// The floating tab bar. With the buttons, it is the one thing made of glass: it floats over the
// content and bends it as it scrolls by, as Apple's Liquid Glass does (glass is for the controls
// layer, never for the content). It is the buttons' own clear glass, rim light and all, only
// it does not swell or stretch under the pointer: a bar holds still.
export default function GlassNav() {
  // Always one tab selected, so a change always travels as the glass lens.
  const [active, setActive] = useState<SectionId>("about");
  // false on the server, true in the browser: the theme is only known after hydration.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const phone = useSyncExternalStore(subscribePhone, () => matchMedia(PHONE).matches, () => false);
  const { resolvedTheme, setTheme } = useTheme();

  // While the page scrolls to a tab that was clicked, the scroll spy keeps still: otherwise it
  // would select every section the page passes on the way, and the lens would travel to each.
  const locked = useRef(false);
  const release = useRef<() => void>(() => {});

  useEffect(() => {
    let frame = 0;
    const spy = () => {
      if (locked.current || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!locked.current) setActive(sectionInView());
      });
    };
    spy();
    addEventListener("scroll", spy, { passive: true });
    addEventListener("resize", spy, { passive: true });

    let idle = 0;
    let cap = 0;
    const unlock = () => {
      if (!locked.current) return;
      locked.current = false;
      clearTimeout(idle);
      clearTimeout(cap);
      spy();
    };
    // The scroll has ended: `scrollend` where the browser has it, else no scroll for 250 ms. The
    // wait starts with the first scroll, not the click: a slow frame can hold the scroll's start.
    const onScroll = () => {
      if (!locked.current) return;
      clearTimeout(idle);
      idle = window.setTimeout(unlock, 250);
    };
    // The reader takes over with the wheel, a finger or a key: the spy follows them at once.
    // Not on the bar itself: a finger on a tab, or the arrow keys that move the tabs, choose a
    // tab as a click does (and on a phone the touch arrives just after the tab is chosen).
    const takeOver = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("nav[aria-label=Site]")) return;
      unlock();
    };
    release.current = () => {
      clearTimeout(cap);
      clearTimeout(idle);
      // A cap, in case the page never scrolls (it is there already) or never says it stopped.
      cap = window.setTimeout(unlock, 2000);
    };
    addEventListener("scrollend", unlock);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("wheel", takeOver, { passive: true });
    addEventListener("touchstart", takeOver, { passive: true });
    addEventListener("keydown", takeOver);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      clearTimeout(cap);
      removeEventListener("scroll", spy);
      removeEventListener("resize", spy);
      removeEventListener("scrollend", unlock);
      removeEventListener("scroll", onScroll);
      removeEventListener("wheel", takeOver);
      removeEventListener("touchstart", takeOver);
      removeEventListener("keydown", takeOver);
    };
  }, []);

  /** Select `id` once, then scroll there with the spy held still until the scroll ends. */
  const go = useCallback((id: SectionId, scroll: () => void) => {
    locked.current = true;
    setActive(id);
    scroll();
    release.current();
  }, []);

  const dark = resolvedTheme !== "light";

  // One theme button, rendered where it belongs: inside the bar from `sm` up, and on a phone as
  // its own round glass button beside the bar, as Apple sets a search button beside its tab bar.
  const themeButton = (big: boolean) =>
    mounted ? (
      <GlassButton
        size="sm"
        className={big ? "h-14! w-14! px-0! [&_svg]:size-5!" : "size-8 px-0!"}
        aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
        onClick={() => setTheme(dark ? "light" : "dark")}
      >
        {dark ? <LuSun /> : <LuMoon />}
      </GlassButton>
    ) : (
      <span className={big ? "size-14" : "size-8"} />
    );

  return (
    <nav
      aria-label="Site"
      // Phone: above the home indicator and Safari's own bottom bar (the safe area needs
      // `viewport-fit=cover`, set in the layout).
      className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+0.75rem)] z-40 mx-auto flex w-max max-w-[calc(100vw-1rem)] items-center gap-2 sm:top-5 sm:bottom-auto"
    >
      <div
        data-glass-host=""
        className="glass-chrome flex items-center gap-0.5 rounded-full border border-black/10 bg-white/60 p-1 backdrop-blur-md sm:gap-1 dark:border-white/15 dark:bg-white/10"
      >
        {/* The glass layer must be the host's first child. */}
        <GlassLayer material="clear" tint={0.45} blur={4} swell={false} pull={false} />
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            go(sections[0], () => window.scrollTo({ top: 0, behavior: "smooth" }));
          }}
          className="hidden h-8 items-center pr-1 pl-3 text-[15px] font-semibold tracking-tight sm:flex"
          aria-label="Back to top"
        >
          TS
        </a>
        <GlassTabs
          aria-label="Sections"
          value={active}
          onValueChange={(id) => go(id, () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }))}
          options={options}
          // At rest the lens settles into this pill and takes its colour from it, so the colour must
          // be opaque (the engine ignores alpha). `tab-pill` adds a glass rim with box-shadow, which
          // leaves the lens colour alone.
          highlightClassName="tab-pill bg-[#e3e3e8] dark:bg-[#3a3a3c]"
          className="bg-transparent! dark:bg-transparent! max-sm:gap-0 max-sm:p-0 max-sm:[&_[role=radio]]:h-12 max-sm:[&_[role=radio]]:w-[4.25rem] max-sm:[&_[role=radio]]:flex-col max-sm:[&_[role=radio]]:gap-1 max-sm:[&_[role=radio]]:px-0 max-sm:[&_svg]:size-[18px]"
        />
        {!phone && themeButton(false)}
      </div>
      {phone && themeButton(true)}
    </nav>
  );
}
