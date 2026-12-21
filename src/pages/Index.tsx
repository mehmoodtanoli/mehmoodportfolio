import HeroTrace from "@/components/HeroTrace";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <div>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <HeroTrace />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
