import type { ReactNode } from "react";

export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-28">
      <header className="mb-6 px-2">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="font-display mt-1 text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h2>
      </header>
      {children}
    </section>
  );
}
