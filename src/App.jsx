import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import CodingProfiles from "./components/CodingProfiles";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import SunsetSky from "./components/SunsetSky";
import PondRipples from "./components/PondRipples";

export default function App() {
  // Single observer reveals any element tagged `.reveal` as it scrolls in.
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen text-text overflow-x-hidden">
      <SunsetSky />
      <PondRipples />

      <Navbar />

      <main>
        <AboutMe />
        <Experience />
        <Skills />
        <Projects />
        <CodingProfiles />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
