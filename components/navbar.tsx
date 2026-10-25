"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(`#${visibleSection.target.id}`);
        }
      },
      { rootMargin: "-20% 0px -65%", threshold: [0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8"
      >
        <a
          href="#top"
          className="font-mono text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-emerald-300"
        >
          HB<span className="text-emerald-400">.</span>
        </a>
        <div className="flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900/70 p-1">
          {links.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors sm:px-4 ${
                  isActive
                    ? "bg-zinc-800 text-emerald-300"
                    : "text-zinc-500 hover:text-zinc-100"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <a
          href="#contact"
          className="hidden items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-sky-300 sm:inline-flex"
        >
          Let&apos;s talk
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>
    </header>
  );
}
