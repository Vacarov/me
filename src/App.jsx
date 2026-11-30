import About from "./components/About.jsx"
import Contact from "./components/Contact.jsx"
import Header from "./components/Header.jsx"
import Hero from "./components/Hero.jsx"
import Projects from "./components/Projects.jsx"
import Work from "./components/Work.jsx"
import { site } from "./content.js"

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Contact />
      </main>
      <footer>
        <p>{site.name}</p>
      </footer>
    </>
  )
}
