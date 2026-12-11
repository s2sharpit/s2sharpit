import { LuArrowUpRight } from "react-icons/lu";
import SectionHeading from "./SectionHeading";

const stats = [
  { value: "13M+", label: "users on the insurance platform I ship to" },
  { value: "#12", label: "of 1,000+ contributors in GSSoC '23" },
  { value: "100+", label: "pull requests merged across open source" },
  { value: "30%", label: "faster page loads after SSR migrations" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-28" aria-label="About me">
      <SectionHeading index="01" kicker="Intro" title="About" />

      <div className="grid lg:grid-cols-12 gap-5">
        <div className="reveal glass glass-refract lg:col-span-7 p-7 sm:p-10 [--radius:36px]">
          <div className="space-y-5 text-muted-text leading-relaxed text-[15px] sm:text-base text-pretty">
            <p>
              <span className="text-foreground font-medium">
                Software engineer
              </span>{" "}
              with hands-on experience across full-stack development, agentic
              AI systems, and automated deployment pipelines. Currently at
              Capgemini, engineering modules for an enterprise insurance
              platform that serves 13 million users. Outside of that, I
              independently architect AI-powered platforms that connect large
              language models, microservices, and CI/CD infrastructure — built
              to be production-ready from day one, not just demo-ready.
            </p>
            <p>
              I think at the product level before writing a line of code. My
              focus is on systems that are{" "}
              <span className="text-foreground">
                scalable, AI-augmented, and maintainable
              </span>{" "}
              — not just functional.
            </p>
            <p>
              Open to backend, full-stack, and AI engineering roles where I can
              contribute meaningfully from day one.
            </p>
          </div>

          <a
            href="/cv"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            View curriculum vitae
            <LuArrowUpRight className="h-4 w-4 text-muted-text transition-transform duration-500 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <ul className="lg:col-span-5 grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <li
              key={s.value}
              className="reveal glass glass-refract glass-press p-5 sm:p-6 flex flex-col justify-between min-h-40"
              style={{ ["--delay" as string]: `${80 * (i + 1)}ms` }}
            >
              <span className="font-display text-5xl sm:text-6xl font-semibold tracking-tight text-foreground">
                {s.value}
              </span>
              <span className="mt-3 text-xs leading-snug text-muted-text">
                {s.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
