import { LuChevronRight } from "react-icons/lu";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { projects, type Project } from "@/data/portfolio";

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
      {project.url && (
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="link-more">
          Visit site <LuChevronRight className="size-4" />
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="link-more">
          View source <LuChevronRight className="size-4" />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" title="Projects." kicker="Built to ship, not just to demo.">
      {featured && (
        <Reveal className="tile relative overflow-hidden p-8 sm:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-1/2 -right-1/4 size-[640px] rounded-full opacity-70"
            style={{ backgroundImage: "radial-gradient(circle, var(--glow-1), transparent 65%)" }}
          />
          <div className="relative grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="text-accent text-sm font-semibold">Featured · {featured.timeline}</p>
              <h3 className="mt-3 text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] sm:text-[56px]">
                {featured.title}
              </h3>
              <p className="mt-2 text-xl font-medium sm:text-2xl">{featured.subtitle}</p>
              <p className="text-muted-text mt-6 text-[17px] leading-relaxed">{featured.description}</p>
              <div className="mt-8">
                <Links project={featured} />
              </div>
            </div>
            <div className="lg:border-border lg:col-span-2 lg:border-l lg:pl-10">
              <p className="text-muted-text text-xs font-semibold tracking-[0.08em] uppercase">Built with</p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-[15px] lg:grid-cols-1">
                {featured.techstack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-3 lg:mt-5 lg:gap-5">
        {rest.map((project, i) => (
          <Reveal key={project.title} delay={i * 80} className="tile flex flex-col p-8">
            <p className="text-muted-text text-sm">{project.timeline}</p>
            <h3 className="mt-3 text-2xl leading-tight font-semibold tracking-[-0.02em]">{project.title}</h3>
            <p className="mt-1 text-[15px] font-medium">{project.subtitle}</p>
            <p className="text-muted-text mt-4 flex-1 text-[15px] leading-relaxed">{project.description}</p>
            <p className="mt-6 text-[13px]">{project.techstack.join(" · ")}</p>
            <div className="mt-5">
              <Links project={project} />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
