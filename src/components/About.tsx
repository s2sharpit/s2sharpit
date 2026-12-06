import LiquidCard from "@/components/LiquidCard";
import Section from "@/components/Section";
import { about, statement, stats } from "@/data/portfolio";

// Apple's "Get the highlights" bento: one idea per tile, the figure is the hero of each.
// Six columns on desktop: the statement takes four columns and two rows, two figures sit
// beside it, and three more fill the row below, so every row ends flush.
const spans = [
  "sm:col-span-1 lg:col-span-2",
  "sm:col-span-1 lg:col-span-2",
  "sm:col-span-1 lg:col-span-2",
  "sm:col-span-1 lg:col-span-2",
  "sm:col-span-2 lg:col-span-2",
];

export default function About() {
  return (
    <Section id="about" title="Highlights." kicker="The short version.">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
        <LiquidCard className="flex flex-col justify-between p-8 sm:col-span-2 sm:p-10 lg:col-span-4 lg:row-span-2">
          <p className="text-[28px] leading-[1.12] font-semibold tracking-[-0.02em] text-balance sm:text-[40px]">
            {statement}
          </p>
          <p className="text-muted-text mt-8 max-w-xl text-[17px] leading-relaxed">{about[0]}</p>
        </LiquidCard>
        {stats.map((stat, i) => (
          <LiquidCard key={stat.value} delay={(i % 3) * 80} className={`flex flex-col justify-between p-8 ${spans[i]}`}>
            <span className="text-gradient text-[56px] leading-none font-semibold tracking-[-0.04em] sm:text-[64px]">
              {stat.value}
            </span>
            <span className="text-muted-text mt-6 text-[15px] leading-snug">{stat.label}</span>
          </LiquidCard>
        ))}
      </div>
    </Section>
  );
}
