import { Navbar } from "../features/landing/navbar";
import { Hero } from "../features/landing/hero";
import { InteractiveDemo } from "../features/interactive-demo";
import { LearningExperience } from "../features/landing/learning-experience";
import { Features } from "../features/landing/features";
import { Testimonials } from "../features/landing/testimonials";
import { Pricing } from "../features/landing/pricing";
import { FAQ } from "../features/landing/faq";
import { Footer } from "../features/landing/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col min-h-screen">
        <Hero />
        <InteractiveDemo />
        <LearningExperience />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
