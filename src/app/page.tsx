import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { MotionEffects } from "@/components/motion/MotionEffects";
import { TechMarquee } from "@/components/motion/TechMarquee";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Services />
        <Contact />
      </main>
      <Footer />
      <MotionEffects />
    </>
  );
}
