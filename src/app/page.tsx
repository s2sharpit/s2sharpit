import AuroraBackground from "@/components/AuroraBackground";
import GlassNav from "@/components/GlassNav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AuroraBackground />
      <GlassNav />
      <main className="mx-auto flex max-w-5xl flex-col gap-24 px-4 pt-28 pb-12 sm:px-6 sm:pt-32 lg:gap-32">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Footer />
      </main>
    </>
  );
}
