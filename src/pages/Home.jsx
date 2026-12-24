import Navbar from "../components/common/Navbar";
import Hero from "../components/hero/Hero";
import About from "../components/about/About";
import Lab from "../components/lab/Lab";
import Skills from "../components/skills/Skills";
import Experience from "../components/experience/Experience";
import Projects from "../components/projects/Projects";
import Contact from "../components/contact/Contact";
import Education from "../components/education/Education";
import Interests from "../components/interests/Interests";
import Footer from "../components/common/Footer";

// Sections alternate between dark blue and white bands.
export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Lab />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
