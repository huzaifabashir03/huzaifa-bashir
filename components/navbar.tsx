"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const links = [
  { href: "#skills", label: "Stack" },
  { href: "#experience", label: "Experience" },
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
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f3f1ea]/90 backdrop-blur-xl">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#top"
          className="font-display whitespace-nowrap text-[13px] tracking-tight text-black sm:text-xl"
          aria-label="Back to top"
        >
          Huzaifa Bashir<span className="text-[#3155f5]">.</span>
        </a>
        <div className="flex min-w-0 items-center justify-center gap-0 border-x border-black/10 px-0.5 sm:gap-1 sm:px-2">
          {links.map((link) => {
            const isActive = activeSection === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`px-1 py-2 text-[11px] font-semibold transition-colors sm:px-4 sm:text-xs ${
                  isActive ? "text-[#3155f5]" : "text-black/55 hover:text-black"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
        <a
          href="#contact"
          className="hidden items-center gap-1 border-b border-black pb-1 text-xs font-semibold text-black transition-colors hover:border-[#3155f5] hover:text-[#3155f5] sm:inline-flex"
        >
          Let&apos;s talk
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>
    </header>
  );
}
