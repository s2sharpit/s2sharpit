import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaRegEnvelope,
} from "react-icons/fa6";
import { LuArrowUpRight, LuMapPin, LuArrowDown } from "react-icons/lu";
import ProfileAvatar from "./ProfileAvatar";

const socialLinks = [
  { icon: FaGithub, href: "https://github.com/s2sharpit", label: "GitHub" },
  { icon: FaLinkedin, href: "https://linkedin.com/in/s2sharpit", label: "LinkedIn" },
  { icon: FaXTwitter, href: "https://x.com/s2sharpit", label: "X" },
  { icon: FaRegEnvelope, href: "mailto:s2sharpit@gmail.com", label: "Email" },
];

export default function Hero() {
  return (
    <header
      id="top"
      className="relative min-h-svh flex flex-col justify-center pt-28 pb-24 sm:pt-32"
    >
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Identity */}
        <div className="lg:col-span-7">
          <div className="reveal flex items-center gap-4">
            <ProfileAvatar src="/s2sharpit.png" alt="Tushar Saini" />
            <span className="glass glass-chip inline-flex items-center gap-2 px-3.5 py-1.5 text-xs text-muted-text">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to backend, full-stack &amp; AI roles
            </span>
          </div>

          <h1
            className="reveal mt-8 font-display font-semibold tracking-[-0.03em] leading-[0.82] text-[clamp(4.25rem,13vw,10.5rem)]"
            style={{ ["--delay" as string]: "80ms" }}
          >
            <span className="block text-liquid">Tushar</span>
            <span className="block italic font-light pl-[0.6em] text-liquid">
              Saini
            </span>
          </h1>

          <div
            className="reveal mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-base sm:text-lg"
            style={{ ["--delay" as string]: "160ms" }}
          >
            <span className="font-medium text-foreground">Software Engineer</span>
            <span className="h-1 w-1 rounded-full bg-muted-text/60" />
            <span className="inline-flex items-center gap-1.5 text-muted-text">
              <LuMapPin className="h-4 w-4" /> Hyderabad, India
            </span>
          </div>

          <p
            className="reveal mt-4 max-w-md text-muted-text italic text-pretty"
            style={{ ["--delay" as string]: "220ms" }}
          >
            Full-stack engineer. AI systems builder. High bias for action
          </p>
        </div>

        {/* Glass action panel */}
        <div
          className="reveal lg:col-span-5"
          style={{ ["--delay" as string]: "260ms" }}
        >
          <div className="glass glass-refract p-6 sm:p-8 [--radius:36px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-text">
              Currently
            </span>
            <p className="mt-3 font-display text-3xl sm:text-4xl leading-tight">
              Building enterprise insurance at{" "}
              <a
                href="https://www.capgemini.com"
                target="_blank"
                rel="noopener noreferrer"
                className="italic text-accent hover:underline underline-offset-4"
              >
                Capgemini
              </a>{" "}
              for 13M+ users.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/cv"
                target="_blank"
                rel="noopener noreferrer"
                className="glass glass-chip glass-accent glass-press group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold [--radius:9999px]"
              >
                View curriculum vitae
                <LuArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="mailto:s2sharpit@gmail.com"
                className="glass glass-chip glass-press inline-flex items-center gap-2 px-5 py-3 text-sm font-medium [--radius:9999px]"
              >
                Say hello
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-text">Find me on</span>
              <ul className="flex items-center gap-2" aria-label="Social media links">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="glass glass-chip glass-press grid place-items-center h-11 w-11 text-muted-text hover:text-accent [--radius:9999px]"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="hidden sm:grid glass glass-chip glass-press absolute bottom-10 inset-x-0 mx-auto h-12 w-8 place-items-center text-muted-text [--radius:9999px]"
      >
        <LuArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </a>
    </header>
  );
}
