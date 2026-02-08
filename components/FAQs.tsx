"use client";

export function FAQs() {
  const faqs = [
    {
      question: "What types of therapy do you offer?",
      answer:
        "I specialize in anxiety therapy, trauma counseling, and burnout support. My approach is collaborative and tailored to your unique needs."
    },
    {
      question: "Do you offer online sessions?",
      answer:
        "Yes, I provide both in-person sessions in Santa Monica and secure telehealth sessions for clients who prefer remote therapy."
    },
    {
      question: "How long is a typical session?",
      answer:
        "Sessions usually last 50 minutes. This allows enough time to explore challenges while keeping the process focused and manageable."
    },
    {
      question: "Do you accept insurance?",
      answer:
        "I am an out-of-network provider. Many clients receive partial reimbursement from their insurance company. I can provide a superbill for claims."
    },
    {
      question: "How do I schedule a consultation?",
      answer:
        "You can schedule a free consultation by clicking the 'Schedule a Free Consult' button above or contacting me directly through the form."
    }
  ];

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="
        relative w-full
        bg-[#1f3a2e]
        px-6 py-20 lg:py-28
      "
    >
      {/* subtle texture glow */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 to-transparent" />

      <div className="relative mx-auto max-w-5xl">
        <h2
          id="faqs-heading"
          className="
            mb-14 text-center
            font-serif text-3xl md:text-4xl
            font-semibold
            text-[#f3f7f4]
          "
        >
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="
                group rounded-2xl
                bg-[#2c4b3d]
                p-6 md:p-7
                shadow-lg
                transition-all duration-300 ease-out
                hover:bg-[#345a49]
                hover:shadow-2xl
              "
            >
              <h3 className="mb-3 text-lg font-medium text-[#e6efe9]">
                {faq.question}
              </h3>

              <p className="leading-relaxed text-[#cfe1d7]">
                {faq.answer}
              </p>

              {/* calm accent */}
              <div className="mt-5 h-[2px] w-10 bg-[#9fc7b2] opacity-60 transition-all duration-300 group-hover:w-16" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


