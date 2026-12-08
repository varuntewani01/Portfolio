import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import TechUniverse from "@/components/sections/TechUniverse";
import Projects from "@/components/sections/Projects";
import Philosophy from "@/components/sections/Philosophy";
import Experience from "@/components/sections/Experience";
import Beyond from "@/components/sections/Beyond";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <TechUniverse />
      <Projects />
      <Philosophy />
      <Experience />
      <Beyond />
      <Contact />
    </main>
  );
}
