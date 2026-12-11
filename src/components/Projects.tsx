import { LuArrowUpRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

const projectsList = [
  {
    title: "PawProtect",
    subtitle: "AI-Powered Pet Insurance Platform",
    timeline: "Feb – May 2026",
    techstack: [
      "Java",
      "Spring Boot",
      "FastAPI",
      "Angular SSR",
      "MySQL",
      "Docker",
      "GitHub Actions",
      "Google Gemini AI",
    ],
    url: "https://pawprotect.s2sharpit.dev",
    github: "https://github.com/s2sharpit/pawprotect",
    description:
      "Architected a microservices platform (Spring Boot + Angular SSR + FastAPI) containerised with Docker Compose for full dev/prod environment parity. Integrated Google Gemini AI to parse veterinary PDFs, extracting structured health data and returning eligibility decisions as validated JSON. Secured all API surfaces with JWT authentication, HTTP-only cookies, and SSR-compatible Bearer token forwarding; automated CI/CD via GitHub Actions to GHCR and DigitalOcean.",
  },
  {
    title: "CodeFusion",
    subtitle: "Developer Project Sharing Platform",
    timeline: "Mar – May 2024",
    techstack: ["Next.js", "Node.js", "MongoDB", "TailwindCSS", "GitHub API"],
    url: "https://codefusion.s2sharpit.dev",
    github: "https://github.com/s2sharpit/codefusion",
    description:
      "Built a full-stack platform enabling students to create portfolios, showcase projects with GitHub API-enriched metadata (descriptions, languages, topics, collaborators), and discover peers via search and filters. Shipped a likes / engagement system to surface trending work, driving platform interactivity and user retention.",
  },
  {
    title: "Drug Addiction Risk Prediction Model",
    subtitle: "ML Classification",
    timeline: "Feb – Jun 2025",
    techstack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    url: "https://github.com/s2sharpit/drug-addiction",
    description:
      "Trained a supervised classification model predicting addiction risk, achieving 81% accuracy on a 13,000-sample test set. Benchmarked Random Forest, SVM, and Logistic Regression; applied feature selection and data cleaning to reduce overfitting and improve generalisation.",
  },
  {
    title: "B. S. Senior Secondary",
    subtitle: "School Website",
    timeline: "Feb – Jun 2025",
    techstack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    url: "https://bsseniorsecondary.in",
    github: "https://github.com/s2sharpit/school",
    description:
      "Designed and developed a production school website for BS Senior Secondary, currently live and serving the institution. Built with Next.js and TailwindCSS for performance and responsive design across devices. Delivered a clean information architecture covering admissions, academics, and contact — prioritising usability for a non-technical audience.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-28" aria-label="Projects showcase">
      <SectionHeading index="03" kicker="Selected work" title="Projects" />

      <div className="grid md:grid-cols-2 gap-5">
        {projectsList.map((project, idx) => {
          const featured = idx === 0;
          return (
            <article
              key={project.title}
              className={`reveal glass glass-refract glass-press group flex flex-col p-6 sm:p-8 [--radius:32px] ${
                featured ? "md:col-span-2 md:p-10" : ""
              }`}
              style={{ ["--delay" as string]: `${(idx % 2) * 90}ms` }}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-text">
                  {String(idx + 1).padStart(2, "0")} — {project.timeline}
                </span>
                <div className="relative z-10 flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source on GitHub`}
                      className="glass glass-chip glass-press grid place-items-center h-10 w-10 text-muted-text hover:text-accent [--radius:9999px]"
                    >
                      <FaGithub className="h-4 w-4" />
                    </a>
                  )}
                  <span
                    aria-hidden="true"
                    className="glass glass-chip glass-accent grid place-items-center h-10 w-10 [--radius:9999px] transition-transform duration-700 [transition-timing-function:var(--spring-bouncy)] group-hover:scale-110"
                  >
                    <LuArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>

              <h3
                className={`mt-6 font-display font-semibold tracking-tight leading-[0.95] ${
                  featured ? "text-5xl sm:text-6xl" : "text-4xl"
                }`}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
                >
                  {project.title}
                </a>
              </h3>
              <p className="mt-2 text-sm font-medium text-accent">
                {project.subtitle}
              </p>

              <p
                className={`mt-5 text-sm leading-relaxed text-muted-text text-pretty ${
                  featured ? "md:text-[15px] max-w-3xl" : ""
                }`}
              >
                {project.description}
              </p>

              <div className="mt-auto pt-6 flex flex-wrap gap-2">
                {project.techstack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
