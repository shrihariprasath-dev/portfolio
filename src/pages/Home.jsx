import Navbar from "../components/common/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Projects from "../components/projects/Projects";
import EvDesign from "../components/ev/EvDesign";
import Experience from "../components/experience/Experience";
import Skills from "../components/skills/Skills";
import Education from "../components/education/Education";
import Contact from "../components/contact/Contact";
import Footer from "../components/common/Footer";

// Sections alternate between light and dark blue bands. The demos (lab) sit inside About.
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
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
