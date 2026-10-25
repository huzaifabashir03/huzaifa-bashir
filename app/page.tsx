import { Hero } from "@/components/hero";
import { BentoGrid } from "@/components/bento-grid";
import { Contact } from "@/components/contact";
import { Navbar } from "@/components/navbar";
import { TechStack } from "@/components/tech-stack";

export default function HomePage() {
  return (
    <main id="top" className="flex flex-col gap-24 pb-24">
      <Navbar />
      <Hero />
      <TechStack />
      <BentoGrid />
      <Contact />
      <footer className="border-t border-zinc-800/80 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <span>Huzaifa Bashir · Product Engineer</span>
          <span>Built with Next.js, TypeScript, and care.</span>
        </div>
      </footer>
    </main>
  );
}
