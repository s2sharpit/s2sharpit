import LiquidEnvironment from "@/components/LiquidEnvironment";
import Dock from "@/components/Dock";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <div className="relative min-h-screen text-foreground">
      <LiquidEnvironment />
      <Dock />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <Hero />

        <main className="flex flex-col gap-28 md:gap-40 pb-16">
          <About />
          <Experience />
          <Projects />
          <Skills />
        </main>

        <footer className="pb-28 sm:pb-12">
          <div className="glass glass-refract flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 text-center text-xs text-muted-text [--radius:28px] sm:[--radius:9999px]">
            <span>Designed &amp; coded by Tushar Saini.</span>
            <span>Built with Next.js &amp; Tailwind CSS · liquid glass in SVG + CSS.</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
