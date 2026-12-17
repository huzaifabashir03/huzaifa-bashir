import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento-grid";
import { Contact } from "@/components/contact";
import { Navbar } from "@/components/navbar";
import { TechStack } from "@/components/tech-stack";
import { Experience } from "@/components/experience";

export default function HomePage() {
  return (
    <main id="top" className="flex flex-col gap-16 pb-16 sm:gap-20 sm:pb-20">
      <Navbar />
      <Hero />
      <TechStack />
      <Experience />
      <BentoGrid />
      <Contact />
      <footer className="border-t border-black/10 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-black/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            Huzaifa Bashir · Full Stack Engineer ·{" "}
            <span className="normal-case">@huzaifabashir03</span>
          </span>
          <span className="normal-case">Huzaifa Bashir Web &amp; AI Stack</span>
          <span>Built with Next.js, TypeScript, and care.</span>
        </div>
      </footer>
    </main>
  );
}
