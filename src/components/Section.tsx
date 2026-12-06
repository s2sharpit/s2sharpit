import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

// Apple's two-tone section headline: "Projects. Built to ship."
export default function Section({
  id,
  title,
  kicker,
  children,
}: {
  id: string;
  title: string;
  kicker: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4 sm:scroll-mt-24 py-20 sm:py-28">
      <Reveal>
        <h2
          id={`${id}-title`}
          className="max-w-3xl text-[40px] leading-[1.05] font-semibold tracking-[-0.025em] text-balance sm:text-[56px]"
        >
          {title} <span className="text-muted-text">{kicker}</span>
        </h2>
      </Reveal>
      <div className="mt-12 sm:mt-16">{children}</div>
    </section>
  );
}
