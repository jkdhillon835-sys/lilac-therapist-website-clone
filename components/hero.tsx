"use client";

import Image from "next/image";
import { useSmoothScroll } from "@/hooks/use-smooth-scroll";

export function Hero() {
  const { scrollToSection } = useSmoothScroll();

  return (
    <section className="relative overflow-hidden bg-[#e6ebe6]">
      
      {/* 🌿 LARGE SAGE BACKGROUND SHAPE */}
      <div className="absolute left-0 top-0 h-full w-[58%] rounded-r-[320px] bg-[#cfd9d2]" />

      {/* 🌿 SOFT DEEP ACCENT */}
      <div className="absolute bottom-[-140px] right-[10%] h-[300px] w-[300px] rounded-full bg-[#a9bfb3] opacity-80 blur-sm" />

      <div className="relative mx-auto max-w-7xl px-6 py-28">
        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* 🖼️ IMAGE — LEFT */}
          <div className="relative mx-auto lg:mx-0">
            <div className="relative aspect-[3/4] max-w-md overflow-hidden rounded-[140px] shadow-[0_55px_120px_-40px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/Dr. Maya Reynolds.png"
                alt="Dr. Maya Reynolds"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* 📝 TEXT — RIGHT */}
          <div className="max-w-xl">
            <p className="mb-6 text-xs font-inter uppercase tracking-[0.24em] text-[#4f6d61]">
              Licensed Psychologist in Santa Monica
            </p>

            <h1 className="mb-8 font-playfair text-5xl leading-tight text-[#1c2a24] lg:text-6xl">
              Your Santa Monica
              <br />
              Therapist for
              <br />
              healing & growth
            </h1>

            <p className="mb-10 max-w-lg font-inter text-lg leading-relaxed text-[#3f4f49]">
              You don’t have to face anxiety, trauma, or burnout alone.
              I provide a warm, collaborative space where you can feel
              truly heard and supported as we work toward lasting change.
            </p>

            <div className="flex items-center gap-6">
              <button
                onClick={() => scrollToSection("contact")}
                className="
                  rounded-full bg-[#4f6d61]
                  px-9 py-4 text-sm font-medium text-white
                  shadow-[0_20px_55px_-16px_rgba(79,109,97,0.95)]
                  transition hover:bg-[#435e54]
                "
              >
                Schedule a Free Consult
              </button>

              <button
                onClick={() => scrollToSection("about")}
                className="font-inter text-sm text-[#1c2a24] underline underline-offset-4 hover:opacity-70"
              >
                Learn more about me
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

























