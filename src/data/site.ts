// All of the portfolio's copy lives here, so content changes never touch markup.

export const site = {
  name: "Tushar Saini",
  handle: "s2sharpit",
  url: "https://s2sharpit.dev",
  role: "Software Engineer",
  location: "Hyderabad, India",
  timeZone: "Asia/Kolkata",
  tagline: "Full-stack engineer. AI systems builder. High bias for action.",
  description:
    "Tushar Saini is a software engineer building AI-augmented, full-stack systems with Angular, Spring Boot, Next.js and FastAPI. Based in Hyderabad, India.",
  email: "s2sharpit@gmail.com",
  cv: "/cv",
  keywords: [
    "s2sharpit",
    "Tushar Saini",
    "software engineer",
    "full-stack developer",
    "AI engineer",
    "Angular",
    "Spring Boot",
    "FastAPI",
    "Next.js",
    "portfolio",
    "Hyderabad",
    "India",
  ],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/s2sharpit", icon: "github" },
  { label: "LinkedIn", href: "https://linkedin.com/in/s2sharpit", icon: "linkedin" },
  { label: "X", href: "https://x.com/s2sharpit", icon: "x" },
  { label: "Email", href: `mailto:${site.email}`, icon: "mail" },
] as const;

export const about = [
  "Software engineer with hands-on experience across full-stack development, agentic AI systems, and automated deployment pipelines. Currently at Capgemini, engineering modules for an enterprise insurance platform that serves 13 million users. Outside of that, I independently architect AI-powered platforms that connect large language models, microservices, and CI/CD infrastructure — built to be production-ready from day one, not just demo-ready.",
  "I think at the product level before writing a line of code. My focus is on systems that are scalable, AI-augmented, and maintainable — not just functional.",
  "Open to backend, full-stack, and AI engineering roles where I can contribute meaningfully from day one.",
];

export const experience = [
  {
    timeline: "Sep 2025 – Present",
    start: "2025-09",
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
    start: "2023-05",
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
  name: string;
  summary: string;
  timeline: string;
  impact: string;
  techstack: string[];
  live?: string;
  source?: string;
  description: string;
};

export const projects: Project[] = [
  {
    name: "INR Saathi",
    impact: "Offline-first Android health tracker: no account, no internet, all data stays on the phone.",
    summary: "INR & Warfarin Tracker for Android",
    timeline: "Sep 2025 – Present",
    techstack: ["Flutter", "Dart", "Drift (SQLite)", "Android"],
    live: "/projects/inr-saathi",
    description:
      "Built an Android app for patients on warfarin to log INR readings against their own target range, tick off daily doses, manage medicines and keep symptom notes, with a custom INR trend chart. Local-first architecture on a Drift (SQLite) database with a backend-ready data model, so cloud backup and caregiver alerts can be added later without migrating user data. In closed testing on Google Play.",
  },
  {
    name: "PawProtect",
    impact: "Gemini AI reads veterinary PDFs and returns eligibility decisions as validated JSON.",
    summary: "AI-Powered Pet Insurance Platform",
    timeline: "Feb – May 2026",
    techstack: ["Java", "Spring Boot", "FastAPI", "Angular SSR", "MySQL", "Docker", "GitHub Actions", "Google Gemini AI"],
    live: "https://pawprotect.s2sharpit.dev",
    source: "https://github.com/s2sharpit/pawprotect",
    description:
      "Architected a microservices platform (Spring Boot + Angular SSR + FastAPI) containerised with Docker Compose for full dev/prod environment parity. Integrated Google Gemini AI to parse veterinary PDFs, extracting structured health data and returning eligibility decisions as validated JSON. Secured all API surfaces with JWT authentication, HTTP-only cookies, and SSR-compatible Bearer token forwarding; automated CI/CD via GitHub Actions to GHCR and DigitalOcean.",
  },
  {
    name: "CodeFusion",
    impact: "Students showcase GitHub-enriched projects and discover peers through search and filters.",
    summary: "Developer Project Sharing Platform",
    timeline: "Mar – May 2024",
    techstack: ["Next.js", "Node.js", "MongoDB", "TailwindCSS", "GitHub API"],
    live: "https://codefusion.s2sharpit.dev",
    source: "https://github.com/s2sharpit/codefusion",
    description:
      "Built a full-stack platform enabling students to create portfolios, showcase projects with GitHub API-enriched metadata (descriptions, languages, topics, collaborators), and discover peers via search and filters. Shipped a likes / engagement system to surface trending work, driving platform interactivity and user retention.",
  },
  {
    name: "Drug Addiction Risk Prediction Model",
    impact: "81% accuracy on a 13,000-sample test set across three benchmarked models.",
    summary: "ML Classification",
    timeline: "Feb – Jun 2025",
    techstack: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    source: "https://github.com/s2sharpit/drug-addiction",
    description:
      "Trained a supervised classification model predicting addiction risk, achieving 81% accuracy on a 13,000-sample test set. Benchmarked Random Forest, SVM, and Logistic Regression; applied feature selection and data cleaning to reduce overfitting and improve generalisation.",
  },
  {
    name: "B. S. Senior Secondary",
    impact: "Live in production, designed for a non-technical audience.",
    summary: "School Website",
    timeline: "Feb – Jun 2025",
    techstack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    live: "https://bsseniorsecondary.in",
    source: "https://github.com/s2sharpit/school",
    description:
      "Designed and developed a production school website for BS Senior Secondary, currently live and serving the institution. Built with Next.js and TailwindCSS for performance and responsive design across devices. Delivered a clean information architecture covering admissions, academics, and contact — prioritising usability for a non-technical audience.",
  },
];

export const skills = [
  { category: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript"] },
  { category: "Backend", items: ["Spring Boot", "Node.js", "FastAPI", "REST APIs", "Microservices", "JWT"] },
  { category: "Frontend", items: ["Angular", "Flutter", "React", "Next.js", "TailwindCSS", "HTML5", "CSS3", "SSR"] },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "SQL"] },
  { category: "DevOps & Cloud", items: ["Docker", "GitHub Actions", "CI/CD", "AWS (EC2, S3, IAM)", "Linux", "Git"] },
];

export const nav = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
];
