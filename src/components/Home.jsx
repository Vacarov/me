import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import About from "./About.jsx"
import Contact from "./Contact.jsx"
import Education from "./Education.jsx"
import Hero from "./Hero.jsx"
import Skills from "./Skills.jsx"
import Work from "./Work.jsx"

export default function Home() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <main>
      <Hero />
      <About />
      <Work />
      <Skills />
      <Education />
      <Contact />
    </main>
  )
}
