import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import WorkProcess from "@/components/WorkProcess";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { NAV_LINKS } from "@/data/portfolioData";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(sectionId);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportOffset = 140;

      // If near the bottom of the page, highlight contact
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop - viewportOffset;
        if (scrollY >= top) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#07080d] text-zinc-100 flex flex-col">
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate("home");
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <Hero onNavigate={handleNavigate} />
        <About />
        <Skills />
        <Projects />
        <Services />
        <WorkProcess />
        <Contact />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
