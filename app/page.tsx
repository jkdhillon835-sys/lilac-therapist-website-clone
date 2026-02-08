import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Approach } from "@/components/approach";
import { Office } from "@/components/office";
import { Testimonials } from "@/components/testimonials";
import { Contact } from "@/components/contact";
import { FAQs } from "@/components/FAQs";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <Approach />
        <Office />
        <Testimonials />
        <Contact />
        <FAQs/>
      </main>
      <Footer />
    </>
  );
}
