// All portfolio content in one place. Components only render it.

export const profile = {
  name: "Tushar Saini",
  role: "Software Engineer",
  location: "Hyderabad, India",
  headline: ["Full-stack engineer.", "AI systems builder."],
  intro:
    "High bias for action. Software Engineer at Capgemini, building production-ready systems that connect large language models, microservices, and CI/CD.",
  availability: "Open to backend, full-stack and AI engineering roles",
  avatar: "/avatar.webp",
  cv: "/cv",
  email: "mailto:s2sharpit@gmail.com",
};

export type SocialKey = "github" | "linkedin" | "x" | "email";

export const socials: { key: SocialKey; label: string; href: string }[] = [
  { key: "github", label: "GitHub", href: "https://github.com/s2sharpit" },
  { key: "linkedin", label: "LinkedIn", href: "https://linkedin.com/in/s2sharpit" },
  { key: "x", label: "X", href: "https://x.com/s2sharpit" },
  { key: "email", label: "Email", href: "mailto:s2sharpit@gmail.com" },
];

export const sections = ["about", "experience", "projects", "skills"] as const;
export type SectionId = (typeof sections)[number];

export const about = [
  "Software engineer with hands-on experience across full-stack development, agentic AI systems, and automated deployment pipelines. Currently at Capgemini, engineering modules for an enterprise insurance platform that serves 13 million users. Outside of that, I independently architect AI-powered platforms that connect large language models, microservices, and CI/CD infrastructure — built to be production-ready from day one, not just demo-ready.",
  "I think at the product level before writing a line of code. My focus is on systems that are scalable, AI-augmented, and maintainable — not just functional.",
  "Open to backend, full-stack, and AI engineering roles where I can contribute meaningfully from day one.",
];

export const statement = "I think at the product level before writing a line of code.";

// Every figure comes from the experience and project write-ups below.
export const stats = [
  { value: "13M+", label: "users served by the enterprise insurance platform I build at Capgemini." },
  { value: "#12", label: "out of 1,000+ contributors in GirlScript Summer of Code." },
  { value: "100+", label: "pull requests merged across 10+ open-source repositories." },
  { value: "30%", label: "faster page loads after migrating React apps to Next.js SSR." },
  { value: "81%", label: "accuracy on a 13,000-sample test set for my ML risk model." },
];

export const experiences = [
  {
    timeline: "Sep 2025 – Present",
    role: "Software Engineer",
    company: "Capgemini",
    companyUrl: "https://www.capgemini.com",
    location: "Hyderabad, India",
    description:
      "Engineered Angular UI modules for an enterprise insurance platform serving 13M+ users, delivering end-to-end policy and claims workflows across Agile sprints. Underwent rigorous technical training in Java Core and Spring Boot backend development. Integrated RESTful APIs into Angular services and partnered with backend engineers through daily standups and code reviews to ship features on schedule with zero regressions. Triaged and resolved production defects by diagnosing root causes, applying targeted fixes, and validating resolutions to maintain platform stability at scale.",
    skills: ["Java", "Spring Boot", "Angular", "TypeScript", "REST APIs", "Agile", "Defect Triaging"],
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

export type Project = {
  title: string;
  subtitle: string;
  timeline: string;
  techstack: string[];
  url?: string;
  github?: string;
  description: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "PawProtect",
    subtitle: "AI-Powered Pet Insurance Platform",
    timeline: "Feb – May 2026",
    techstack: ["Java", "Spring Boot", "FastAPI", "Angular SSR", "MySQL", "Docker", "GitHub Actions", "Google Gemini AI"],
    url: "https://pawprotect.s2sharpit.dev",
    github: "https://github.com/s2sharpit/pawprotect",
    featured: true,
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
    title: "Drug Addiction Risk Prediction",
    subtitle: "ML Classification Model",
    timeline: "Feb – Jun 2025",
    techstack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    github: "https://github.com/s2sharpit/drug-addiction",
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

export const skillCategories = [
  { category: "Languages", skills: ["Java", "Python", "JavaScript", "TypeScript"] },
  { category: "Backend", skills: ["Spring Boot", "Node.js", "FastAPI", "REST APIs", "Microservices", "JWT"] },
  { category: "Frontend", skills: ["Angular", "Flutter", "React", "Next.js", "TailwindCSS", "HTML5", "CSS3", "SSR"] },
  { category: "Databases", skills: ["MySQL", "PostgreSQL", "MongoDB", "SQL"] },
  { category: "DevOps & Cloud", skills: ["Docker", "GitHub Actions", "CI/CD", "AWS (EC2, S3, IAM)", "Linux", "Git"] },
];
