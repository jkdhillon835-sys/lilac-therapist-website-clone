import Image from "next/image";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-lilac-light py-20 lg:py-32"
    >
      {/* subtle ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute left-[-15%] top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-lilac/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          {/* Image Section */}
          <div className="relative flex-1">
            <div
              className="
                relative mx-auto aspect-square w-full max-w-md overflow-hidden
                rounded-[60px]
                shadow-[0_25px_60px_-20px_rgba(0,0,0,0.25)]
                transition-transform duration-700 ease-out
                hover:-translate-y-2
              "
            >
              <Image
                src="/images/dr-maya-about.jpg"
                alt="Dr. Maya Reynolds, licensed psychologist in Santa Monica"
                fill
                className="object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Decorative accents */}
            <div
              className="
                absolute -right-4 -top-4 h-32 w-32 rounded-full
                border-2 border-lilac-dark
                transition-transform duration-700 ease-out
                hover:rotate-6
              "
              aria-hidden="true"
            />
            <div
              className="
                absolute -bottom-4 -left-4 h-20 w-20 rounded-full bg-lilac
                transition-transform duration-700 ease-out
                hover:scale-110
              "
              aria-hidden="true"
            />
          </div>

          {/* Text Section */}
          <div className="flex-1 text-center lg:text-left">
            <p className="mb-3 text-sm font-medium uppercase tracking-widest text-lilac-dark">
              About Me
            </p>

            <h2
              id="about-heading"
              className="
                mb-6 font-playfair text-3xl font-semibold
                tracking-tight text-lilac
                md:text-4xl lg:text-5xl
              "
            >
              Warm, Collaborative Therapy in Santa Monica
            </h2>

            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                I’m Dr. Maya Reynolds, a licensed clinical psychologist based in
                Santa Monica, California. I specialize in helping adults
                navigate anxiety, trauma, burnout, and perfectionism. My
                approach is grounded in evidence-based methods while honoring
                your unique story.
              </p>
              <p className="leading-relaxed">
                I integrate Cognitive Behavioral Therapy (CBT), EMDR,
                mindfulness practices, and body-based techniques to create a
                personalized path toward healing. Therapy works best when it
                feels like a true partnership—one where you feel safe, seen, and
                supported every step of the way.
              </p>
              <p className="leading-relaxed">
                Whether you’re struggling with overwhelming worry, processing
                difficult experiences, or simply feeling exhausted by the
                pressure to be perfect, I’m here to help you find relief and
                build a life that feels more aligned with who you truly are.
              </p>
            </div>

            {/* Credentials */}
            <div
              className="mt-8 flex flex-wrap items-center justify-center gap-6 lg:justify-start"
              role="list"
              aria-label="Credentials"
            >
              {[
                { label: "PsyD", sub: "Doctor of Psychology" },
                { label: "CA Licensed", sub: "Psychologist" },
                { label: "10+", sub: "Years Experience" },
              ].map((item, index) => (
                <div
                  key={index}
                  role="listitem"
                  className="
                    text-center lg:text-left
                    transition-transform duration-500 ease-out
                    hover:-translate-y-1
                  "
                >
                  <p className="font-playfair text-2xl font-medium text-lilac-dark">
                    {item.label}
                  </p>
                  <p className="text-sm text-gray-600">{item.sub}</p>
                </div>
              ))}

              <div className="hidden h-12 w-px bg-lilac-light lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}




