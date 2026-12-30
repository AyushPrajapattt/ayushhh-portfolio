import { BootScreen } from "@/components/BootScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Projects } from "@/components/Projects";
import { Roadmap } from "@/components/Roadmap";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BootScreen />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Roadmap />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
