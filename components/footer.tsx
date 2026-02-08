"use client";

import Link from "next/link";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

const navItems = [
  { label: "About", sectionId: "about" },
  { label: "Services", sectionId: "services" },
  { label: "My Approach", sectionId: "approach" },
  { label: "Our Office", sectionId: "office" },
  { label: "Contact", sectionId: "contact" },
];

export function Footer() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <footer
      role="contentinfo"
      className="
        relative overflow-hidden
        border-t border-[#c6d8cd]/70
        bg-gradient-to-b
        from-[#eef3ef]
        via-[#e3ede6]
        to-[#d9e6de]
        py-16
        text-[#2f3a2f]
      "
    >
      {/* Soft sage ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#9fbfb0]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Top section */}
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <Link
              href="/"
              aria-label="Dr. Maya Reynolds - Home"
              className="
                font-serif text-2xl font-medium
                text-[#1f3d2b]
                transition-colors
                hover:text-[#3f6f55]
              "
            >
              Dr. Maya Reynolds
            </Link>
            <p className="mt-2 text-sm text-[#4f6b5d]">
              Licensed Psychologist | Santa Monica, CA
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-6 text-sm md:justify-end"
          >
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                type="button"
                onClick={() => scrollToSection(item.sectionId)}
                className="
                  rounded
                  text-[#4f6b5d]
                  transition-colors
                  hover:text-[#1f3d2b]
                  focus:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#9fbfb0]
                "
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-12 border-t border-[#c6d8cd]/60 pt-8">
          <div className="flex flex-col items-center gap-4 text-center text-sm text-[#4f6b5d] md:flex-row md:justify-between md:text-left">
            <p>© 2026 Dr. Maya Reynolds Therapy. All rights reserved.</p>

            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="transition-colors hover:text-[#1f3d2b]"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="transition-colors hover:text-[#1f3d2b]"
              >
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Internship credit */}
          <div className="mt-6 text-center text-xs text-[#6f8a7a]">
            Designed & Developed by{" "}
            <span className="font-semibold text-[#3f6f55]">
              Jasleen Kaur
            </span>{" "}
            (Internship Assignment)
          </div>
        </div>
      </div>
    </footer>
  );
}







