import Navbar from "../components/common/Navbar";
import Hero from "../components/hero/Hero";
import Lab from "../components/lab/Lab";
import About from "../components/about/About";
import Projects from "../components/projects/Projects";
import EvDesign from "../components/ev/EvDesign";
import Experience from "../components/experience/Experience";
import Skills from "../components/skills/Skills";
import Education from "../components/education/Education";
import Contact from "../components/contact/Contact";
import Footer from "../components/common/Footer";

// After the hero and lab, sections alternate between white and dark blue bands.
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Lab />
        <About />
        <Projects />
        <EvDesign />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
