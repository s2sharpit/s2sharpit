"use client";

import Glass from "@/components/Glass";
import Section from "@/components/Section";
import { skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="04 — Skills" title="Toolbox">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skillCategories.map((group, i) => (
          <Glass
            key={group.category}
            className={`p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:col-span-2 lg:col-span-3" : ""}`}
          >
            <h3 className="font-sans text-xs font-bold tracking-[0.2em] uppercase opacity-70">
              {group.category}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </Glass>
        ))}
      </div>
    </Section>
  );
}
