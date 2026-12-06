"use client";

import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight } from "react-icons/lu";
import { GlassButton } from "@/components/liquid-glass";
import Glass from "@/components/Glass";
import Section from "@/components/Section";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="03 — Projects" title="Things I've built">
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, i) => (
          <Glass
            key={project.title}
            className={`flex flex-col p-7 sm:p-8 ${project.featured || (i === projects.length - 1 && projects.filter((p) => !p.featured).length % 2 === 1) ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] tracking-wider uppercase opacity-60">
                  {project.timeline}
                </span>
                <h3 className="font-display mt-1 text-3xl leading-tight font-semibold">
                  {project.title}
                </h3>
                <p className="text-accent text-sm font-medium">
                  {project.subtitle}
                </p>
              </div>
              {project.featured && (
                <span className="eyebrow mt-1 whitespace-nowrap">Featured</span>
              )}
            </div>

            <p className="mt-4 flex-1 text-sm leading-relaxed opacity-80">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
              {project.techstack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.url && (
                <GlassButton
                  asChild
                  size="sm"
                  material="tinted"
                  icon={<LuArrowUpRight />}
                  className="bg-accent text-white"
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live site
                  </a>
                </GlassButton>
              )}
              {project.github && (
                <GlassButton
                  asChild
                  size="sm"
                  icon={<FaGithub />}
                  iconPosition="start"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Source
                  </a>
                </GlassButton>
              )}
            </div>
          </Glass>
        ))}
      </div>
    </Section>
  );
}
