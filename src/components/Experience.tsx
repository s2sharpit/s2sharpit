import { LuChevronRight } from "react-icons/lu";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { experiences } from "@/data/portfolio";

// A quiet list split by hairlines: content, not containers.
export default function Experience() {
  return (
    <Section id="experience" title="Experience." kicker="Where I've shipped.">
      <ol className="border-border border-t">
        {experiences.map((exp) => (
          <Reveal as="li" key={exp.company} className="border-border grid gap-6 border-b py-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <p className="text-[17px] font-semibold">{exp.company}</p>
              <p className="text-muted-text mt-1 text-sm">{exp.timeline}</p>
              <p className="text-muted-text text-sm">{exp.location}</p>
            </div>
            <div className="md:col-span-8">
              <h3 className="text-2xl font-semibold tracking-[-0.015em] sm:text-[28px]">{exp.role}</h3>
              <p className="text-muted-text mt-4 text-[17px] leading-relaxed">{exp.description}</p>
              <p className="mt-5 text-sm">
                <span className="sr-only">Technologies: </span>
                {exp.skills.join(" · ")}
              </p>
              <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" className="link-more mt-5 text-[15px]">
                Visit {exp.company.split(" (")[0]} <LuChevronRight className="size-4" />
              </a>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
