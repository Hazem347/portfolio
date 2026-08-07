import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { BentoSkills } from "@/components/sections/BentoSkills";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { WhyMe } from "@/components/sections/WhyMe";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hook — Script-Morph Hero */}
        <Hero />
        
        {/* 2. Credibility — What I do */}
        <Services />
        
        {/* 3. Proof — Real work, real results */}
        <Projects />

        {/* 5. Depth — Technical stack, skills, and languages */}
        <BentoSkills />

        {/* 7. Trust — Who I am and my real background */}
        <About />
        <Experience />
        <WhyMe />

        {/* 8. Social proof and numbers */}
        <Stats />
        <Testimonials />

        {/* 9. Ask — Contact and final CTA */}
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
