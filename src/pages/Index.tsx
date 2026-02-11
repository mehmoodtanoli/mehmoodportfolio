import { useEffect, useState } from "react";
import HeroIntro from "@/components/HeroIntro";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const [showContent, setShowContent] = useState(false);

  const handleIntroComplete = () => {
    setShowContent(true);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <div className="relative">
      {!showContent && <HeroIntro onComplete={handleIntroComplete} />}

      <div
        className={`transition-opacity duration-1000 ${showContent ? "opacity-100" : "opacity-0"}`}
      >
        <Navbar show={showContent} />

        <main className="pt-20">
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
