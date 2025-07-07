import React from 'react'
import Navbar from './components/Navbar'
import AboutMe from './components/AboutMe'
import Projects from './components/Projects'
import CodingProfiles from './components/CodingProfiles'
import Achievements from './components/Achievements'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="bg-bg text-text scroll-smooth">
      <Navbar />
      <AboutMe />

      <Projects/>


      <CodingProfiles/>

      <Achievements/>

      <Contact/>
    </div>
  )
}
