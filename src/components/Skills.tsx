import {
  LuCode,
  LuServer,
  LuLayoutPanelTop,
  LuDatabase,
  LuCloud,
} from "react-icons/lu";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    category: "Languages",
    icon: LuCode,
    skills: ["Java", "Python", "JavaScript", "TypeScript"],
    span: "md:col-span-2",
  },
  {
    category: "Backend",
    icon: LuServer,
    skills: ["Spring Boot", "Node.js", "FastAPI", "REST APIs", "Microservices", "JWT"],
    span: "md:col-span-4",
  },
  {
    category: "Frontend",
    icon: LuLayoutPanelTop,
    skills: ["Angular", "Flutter", "React", "Next.js", "TailwindCSS", "HTML5", "CSS3", "SSR"],
    span: "md:col-span-4",
  },
  {
    category: "Databases",
    icon: LuDatabase,
    skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL"],
    span: "md:col-span-2",
  },
  {
    category: "DevOps & Cloud",
    icon: LuCloud,
    skills: ["Docker", "GitHub Actions", "CI/CD", "AWS (EC2, S3, IAM)", "Linux", "Git"],
    span: "md:col-span-6",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-28" aria-label="Technical skills">
      <SectionHeading index="04" kicker="Toolkit" title="Skills" />

      <div className="grid md:grid-cols-6 gap-5">
        {skillCategories.map(({ category, icon: Icon, skills, span }, idx) => (
          <div
            key={category}
            className={`reveal glass glass-refract p-6 sm:p-7 [--radius:32px] ${span}`}
            style={{ ["--delay" as string]: `${idx * 70}ms` }}
          >
            <div className="flex items-center gap-3">
              <span className="glass glass-chip grid place-items-center h-10 w-10 text-accent [--radius:14px]">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-foreground/90">
                {category}
              </h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="glass glass-chip glass-press px-3.5 py-1.5 text-[13px] font-medium text-foreground/85 hover:text-accent cursor-default select-none"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
