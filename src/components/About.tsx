"use client";

import Glass from "@/components/Glass";
import Section from "@/components/Section";
import { about, stats } from "@/data/portfolio";

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="Product-minded engineer">
      <div className="grid gap-4 md:grid-cols-3">
        <Glass className="p-7 md:col-span-2 md:row-span-3 sm:p-8">
          <div className="space-y-4 text-[15px] leading-relaxed opacity-85">
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Glass>
        {stats.map((stat) => (
          <Glass key={stat.value} className="flex flex-col justify-center p-6">
            <span className="font-display text-accent text-5xl leading-none font-semibold">{stat.value}</span>
            <span className="mt-2 text-sm opacity-70">{stat.label}</span>
          </Glass>
        ))}
      </div>
    </Section>
  );
}
