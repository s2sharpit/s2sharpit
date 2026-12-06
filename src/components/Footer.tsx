import { profile, socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-border text-muted-text flex flex-col gap-4 border-t pt-8 pb-[calc(env(safe-area-inset-bottom)+6.5rem)] text-xs sm:pb-8 sm:flex-row sm:items-center sm:justify-between">
      <p>
        Copyright © {new Date().getFullYear()} {profile.name}. Built with Next.js and{" "}
        <a
          href="https://github.com/bilalgursen/liquid-glass"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground underline-offset-2 hover:underline"
        >
          Liquid Glass
        </a>
        .
      </p>
      <ul className="flex gap-5">
        {socials.map((s) => (
          <li key={s.key}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
