"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const navItems = [
  { label: "About", sectionId: "about" },
  { label: "Services", sectionId: "services" },
  { label: "My Approach", sectionId: "approach" },
  { label: "Our Office", sectionId: "office" },
  { label: "Contact", sectionId: "contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-gradient-to-r from-[#f6f8f5]/80 via-[#f2efe9]/80 to-[#eef3ef]/80 shadow-lg backdrop-blur-xl"
          : "bg-gradient-to-r from-[#f6f8f5]/60 via-[#f6f8f5]/60 to-[#ffffff]/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-6xl px-6 py-4">
        <nav className="flex items-center justify-between" aria-label="Main navigation">
          <Link
            href="/"
            className="font-serif text-xl font-medium text-[#1f3d2b] md:text-2xl hover:text-[#2f6f55] transition-colors"
            aria-label="Dr. Maya Reynolds - Home"
          >
            Dr. Maya Reynolds
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                onClick={() => handleNavClick(item.sectionId)}
                className="text-sm font-medium text-[#3f5f4d] transition-colors hover:text-[#1f3d2b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9fc6b0] focus-visible:ring-offset-2 rounded"
                type="button"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => handleNavClick("contact")}
              className="rounded-full bg-[#2f6f55] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#265a45] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9fc6b0] focus-visible:ring-offset-2"
              type="button"
            >
              Schedule a Free Consult
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#1f3d2b] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9fc6b0]"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            type="button"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile nav */}
        {isMenuOpen && (
          <nav
            className="mt-4 flex flex-col gap-4 rounded-xl bg-white/70 backdrop-blur-lg pb-4 pt-4 md:hidden shadow-md"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                onClick={() => handleNavClick(item.sectionId)}
                className="text-left text-sm font-medium text-[#3f5f4d] transition-colors hover:text-[#1f3d2b]"
                type="button"
              >
                {item.label}
              </button>
            ))}

            <button
              onClick={() => handleNavClick("contact")}
              className="rounded-full bg-[#2f6f55] px-6 py-2.5 text-center text-sm font-medium text-white hover:bg-[#265a45] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9fc6b0] focus-visible:ring-offset-2"
              type="button"
            >
              Schedule a Free Consult
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}






