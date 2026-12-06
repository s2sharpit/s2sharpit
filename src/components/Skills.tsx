import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { skillCategories } from "@/data/portfolio";

// Laid out like Apple's Tech Specs page: a label, then the facts, between hairlines.
export default function Skills() {
  return (
    <Section id="skills" title="Skills." kicker="The toolbox.">
      <dl className="border-border border-t">
        {skillCategories.map((group) => (
          <Reveal key={group.category} className="border-border grid gap-3 border-b py-7 md:grid-cols-12 md:gap-10">
            <dt className="text-[17px] font-semibold md:col-span-4">{group.category}</dt>
            <dd className="md:col-span-8">
              <ul className="text-muted-text flex flex-wrap gap-x-6 gap-y-2 text-[17px]">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
