
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Timeline from "./components/Timeline";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white scroll-smooth">
      {/* Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        <section id="hero">
          <Hero />
        </section>

        <section id="about" className="py-16">
          <About />
        </section>

        <section id="timeline" className="py-16 bg-gray-900/40">
          <Timeline />
        </section>

        <section id="projects" className="py-16">
          <Projects />
        </section>

        <section id="contact" className="py-16 bg-gray-900/50">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
