import { LuArrowUpRight } from "react-icons/lu";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

const experiences = [
  {
    timeline: "Sep 2025 – Present",
    role: "Software Engineer",
    company: "Capgemini",
    companyUrl: "https://www.capgemini.com",
    location: "Hyderabad, India",
    description:
      "Engineered Angular UI modules for an enterprise insurance platform serving 13M+ users, delivering end-to-end policy and claims workflows across Agile sprints. Underwent rigorous technical training in Java Core and Spring Boot backend development. Integrated RESTful APIs into Angular services and partnered with backend engineers through daily standups and code reviews to ship features on schedule with zero regressions. Triaged and resolved production defects by diagnosing root causes, applying targeted fixes, and validating resolutions to maintain platform stability at scale.",
    skills: [
      "Java",
      "Spring Boot",
      "Angular",
      "TypeScript",
      "REST APIs",
      "Agile",
      "Defect Triaging",
    ],
  },
  {
    timeline: "May – Aug 2023",
    role: "Open Source Contributor",
    company: "GirlScript Summer of Code (GSSoC)",
    companyUrl: "https://gssoc.girlscript.tech",
    location: "Remote",
    description:
      "Ranked 12 / 1,000+ contributors program-wide by shipping full-stack features across 10+ repositories over 4 months. Migrated 3 projects from React to Next.js, implementing SSR and restructuring codebases to cut page-load time by 30%. Closed 50+ bugs and merged 100+ pull requests across collaborative repos using MERN Stack, Next.js, and TypeScript.",
    skills: ["React", "Next.js", "TypeScript", "SSR", "Git", "MERN Stack"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-28" aria-label="Work experience">
      <SectionHeading index="02" kicker="Career" title="Experience" />

      <ol className="relative space-y-6 md:pl-10">
        {/* Glass rail */}
        <span
          aria-hidden="true"
          className="hidden md:block absolute left-[11px] top-4 bottom-4 w-[2px] rounded-full bg-linear-to-b from-accent/70 via-border to-transparent"
        />
        {experiences.map((exp, idx) => (
          <li
            key={exp.company}
            className="reveal relative"
            style={{ ["--delay" as string]: `${idx * 90}ms` }}
          >
            <span
              aria-hidden="true"
              className="hidden md:block glass glass-chip absolute -left-10 top-8 h-6 w-6 [--radius:9999px]"
            >
              <span className="absolute inset-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
            </span>

            <article className="glass glass-refract glass-press group p-6 sm:p-8 [--radius:32px]">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h3 className="font-sans text-lg sm:text-xl font-semibold leading-snug">
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-baseline gap-1 hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
                    >
                      {exp.role} · {exp.company}
                      <LuArrowUpRight className="h-4 w-4 shrink-0 self-center text-muted-text transition-transform duration-500 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </h3>
                  <span className="block text-xs text-muted-text mt-1">
                    {exp.location}
                  </span>
                </div>
                <span className="glass glass-chip shrink-0 self-start px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-text">
                  {exp.timeline}
                </span>
              </div>

              <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-muted-text text-pretty">
                {exp.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <Tag key={skill}>{skill}</Tag>
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
