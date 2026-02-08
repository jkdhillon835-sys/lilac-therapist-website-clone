"use client";

import { useEffect, useState } from "react";
import { Brain, Heart, Flame } from "lucide-react";

type Leaf = {
  left: string;
  delay: string;
  duration: string;
};

const services = [
  {
    icon: Brain,
    title: "Anxiety Therapy",
    location: "Santa Monica",
    description:
      "Struggling with constant worry, racing thoughts, or panic? Together, we'll uncover the roots of your anxiety and build practical tools to help you feel calm, confident, and in control of your life again.",
  },
  {
    icon: Heart,
    title: "Trauma-Informed Counseling",
    location: "Santa Monica",
    description:
      "Past experiences don't have to define your future. Using EMDR and body-based approaches, I'll help you process difficult memories and reclaim a sense of safety, wholeness, and peace.",
  },
  {
    icon: Flame,
    title: "Burnout & Perfectionism Support",
    location: "Santa Monica",
    description:
      "Feeling exhausted, overwhelmed, or never quite good enough? I specialize in helping high-achievers break free from perfectionism, set healthy boundaries, and rediscover joy and balance.",
  },
];

export function Services() {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    setLeaves(
      Array.from({ length: 14 }).map(() => ({
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 12}s`,
        duration: `${16 + Math.random() * 10}s`,
      }))
    );
  }, []);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-[#f3f6f2] py-20 lg:py-32"
    >
      {/* 🍃 Falling sage leaves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {leaves.map((leaf, i) => (
          <span
            key={i}
            className="absolute top-[-10%] h-3 w-3 rounded-full bg-[#a9b8a2]/40 blur-[1px] animate-leaf"
            style={{
              left: leaf.left,
              animationDelay: leaf.delay,
              animationDuration: leaf.duration,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[#6f826b]">
            How I Can Help
          </p>

          <h2
            id="services-heading"
            className="mx-auto max-w-2xl font-serif text-3xl font-medium tracking-tight text-[#2f3a2f] md:text-4xl lg:text-5xl"
          >
            Services tailored to your{" "}
            <span className="text-[#7c9a82]">unique needs</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={index}
              className="group relative rounded-3xl bg-white/85 p-8 lg:p-10 shadow-sm backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6ede4]">
                <service.icon className="h-7 w-7 text-[#7c9a82]" />
              </div>

              <h3 className="mb-4 font-serif text-xl font-medium text-[#2f3a2f] lg:text-2xl">
                {service.title} in {service.location}
              </h3>

              <p className="text-[15px] leading-relaxed text-[#5e6b5f] lg:text-base">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}





