"use client";

import { LuArrowUpRight } from "react-icons/lu";
import Glass from "@/components/Glass";
import Section from "@/components/Section";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02 — Experience" title="Where I've worked">
      <ol className="relative space-y-4">
        {experiences.map((exp) => (
          <li key={exp.company}>
            <Glass className="p-7 sm:p-8">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-sans text-lg font-semibold leading-snug">
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link hover:text-accent inline-flex items-baseline transition-colors"
                  >
                    {exp.role} · {exp.company}
                    <LuArrowUpRight className="ml-1 size-4 shrink-0 translate-y-0.5 transition-transform group-hover/link:-translate-y-0 group-hover/link:translate-x-0.5" />
                  </a>
                </h3>
                <span className="font-mono text-[11px] tracking-wider whitespace-nowrap uppercase opacity-60">
                  {exp.timeline}
                </span>
              </div>
              <p className="mt-0.5 text-xs opacity-60">{exp.location}</p>
              <p className="mt-4 text-sm leading-relaxed opacity-80">{exp.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                {exp.skills.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </Glass>
          </li>
        ))}
      </ol>
    </Section>
  );
}
