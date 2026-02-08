import Image from "next/image";
import { Check } from "lucide-react";

const approaches = [
  {
    title: "Cognitive Behavioral Therapy (CBT)",
    description:
      "Practical tools to identify and transform negative thought patterns that fuel anxiety, stress, and self-doubt.",
  },
  {
    title: "EMDR Therapy",
    description:
      "Safe, paced trauma work to process painful memories and reduce their emotional charge, helping you move forward with peace.",
  },
  {
    title: "Mindfulness-Based Approaches",
    description:
      "Develop present-moment awareness to calm your nervous system, improve sleep, and reduce reactivity to stress.",
  },
  {
    title: "Body-Oriented Techniques",
    description:
      "Reconnect with your body’s wisdom to release stored tension and build greater resilience in daily life.",
  },
];

export function Approach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="relative overflow-hidden bg-[#F2F0EA] py-24 lg:py-36"
    >
      {/* Top Divider */}
      <div className="absolute top-0 left-0 h-24 w-full bg-gradient-to-b from-white/70 to-transparent" />

      {/* Bottom Divider */}
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-white/70 to-transparent" />

      {/* Ambient Shapes */}
      <div
        aria-hidden="true"
        className="absolute -right-32 top-1/3 h-[520px] w-[520px] rounded-full bg-[#7C9A82]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-32 bottom-20 h-[420px] w-[420px] rounded-full bg-[#6E8F84]/15 blur-3xl"
      />

      {/* Subtle Dotted Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(#2E2E2C 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-14 lg:flex-row-reverse lg:gap-20">
          
          {/* Image Section */}
          <div className="relative flex-1">
            <div
              className="
                relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden
                rounded-tl-[80px] rounded-br-[80px]
                shadow-[0_25px_60px_-25px_rgba(0,0,0,0.35)]
                transition-transform duration-700 ease-out
                hover:-translate-y-2
              "
            >
              <Image
                src="/images/office2.jpeg"
                alt="Calm and private therapy space"
                fill
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Accent Box */}
            <div
              className="
                absolute -bottom-6 -left-6 rounded-2xl bg-[#7C9A82] p-6 text-white
                shadow-2xl
                transition-all duration-500 ease-out
                hover:-translate-y-1
                lg:-left-12
              "
            >
              <p className="font-playfair text-3xl font-medium tracking-tight">
                100%
              </p>
              <p className="text-sm opacity-90">Confidential</p>
            </div>
          </div>

          {/* Text Section */}
          <div className="flex-1">
            <p className="mb-3 text-center text-sm font-medium uppercase tracking-widest text-[#6E8F84] lg:text-left">
              My Approach
            </p>

            <h2
              id="approach-heading"
              className="
                mb-6 text-center font-playfair text-3xl font-semibold
                tracking-tight text-[#2E2E2C]
                md:text-4xl lg:text-left lg:text-5xl
              "
            >
              Evidence-Based Methods, Personalized Care
            </h2>

            <p className="mb-10 text-center leading-relaxed text-[#4A4F4C] lg:text-left">
              I draw from multiple therapeutic modalities to create a customized
              approach that honors your unique experiences and goals. Together,
              we’ll find what works best for you — because healing isn’t
              one-size-fits-all.
            </p>

            {/* Approach List */}
            <ul className="space-y-5" aria-label="Therapeutic approaches">
              {approaches.map((approach, index) => (
                <li
                  key={index}
                  className="
                    group flex gap-4 rounded-2xl bg-[#E4E8E1]/90 p-5
                    backdrop-blur-sm
                    transition-all duration-500 ease-out
                    hover:-translate-y-1 hover:shadow-xl
                  "
                >
                  <div
                    aria-hidden="true"
                    className="
                      flex h-6 w-6 shrink-0 items-center justify-center
                      rounded-full bg-[#7C9A82]
                      transition-transform duration-500
                      group-hover:scale-110
                    "
                  >
                    <Check className="h-4 w-4 text-white" />
                  </div>

                  <div>
                    <h3 className="mb-1 font-medium text-[#2E2E2C]">
                      {approach.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#4A4F4C]">
                      {approach.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}






