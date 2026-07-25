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
    <div className="relative min-h-screen bg-bg text-text overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(100,255,218,0.12),transparent_36%),radial-gradient(circle_at_82%_22%,rgba(56,189,248,0.10),transparent_34%),radial-gradient(circle_at_50%_82%,rgba(14,165,233,0.09),transparent_38%)] motion-safe:animate-[pulse_9s_ease-in-out_infinite]" />
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-accent/12 blur-3xl motion-safe:animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-140px] right-[-60px] h-[26rem] w-[26rem] rounded-full bg-sky-400/10 blur-3xl motion-safe:animate-[pulse_11s_ease-in-out_infinite]" />
        <div className="absolute inset-[-25%] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(100,255,218,0.08),transparent_28%,rgba(56,189,248,0.08),transparent_62%,rgba(100,255,218,0.08))] blur-3xl motion-safe:animate-[spin_50s_linear_infinite]" />
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute inset-0 bg-bg/80" />
      </div>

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
