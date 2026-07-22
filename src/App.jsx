import React from 'react'
import Navbar from './components/Navbar'
import AboutMe from './components/AboutMe'
import Experience from './components/Experience'
import Projects from './components/Projects'
import CodingProfiles from './components/CodingProfiles'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Skills from './components/Skills'

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-text scroll-smooth overflow-x-hidden">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(100,255,218,0.12),transparent_35%),radial-gradient(circle_at_80%_25%,rgba(56,189,248,0.10),transparent_32%),radial-gradient(circle_at_50%_80%,rgba(14,165,233,0.10),transparent_36%)] motion-safe:animate-[pulse_9s_ease-in-out_infinite]" />
        <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-accent/12 blur-3xl motion-safe:animate-[pulse_8s_ease-in-out_infinite]" />
        <div className="absolute bottom-[-140px] right-[-60px] h-[26rem] w-[26rem] rounded-full bg-sky-400/10 blur-3xl motion-safe:animate-[pulse_11s_ease-in-out_infinite]" />
        <div className="absolute inset-[-25%] bg-[conic-gradient(from_180deg_at_50%_50%,rgba(100,255,218,0.10),transparent_28%,rgba(56,189,248,0.10),transparent_62%,rgba(100,255,218,0.10))] blur-3xl motion-safe:animate-[spin_45s_linear_infinite]" />
        <div className="absolute inset-0 bg-bg/78" />
      </div>

      <Navbar />
      <AboutMe />

      <Experience/>

      <Skills/>



      
      <Projects/>


      <CodingProfiles/>

      <Achievements/>

      <Contact/>
    </div>
  )
}
