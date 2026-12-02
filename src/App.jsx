import { BrowserRouter, Route, Routes } from "react-router-dom"
import Game from "./components/Game.jsx"
import Games from "./components/Games.jsx"
import Header from "./components/Header.jsx"
import Home from "./components/Home.jsx"
import { site } from "./content.js"

const basename = import.meta.env.BASE_URL.replace(/\/$/, "")

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/games" element={<Games />} />
        <Route path="/games/:slug" element={<Game />} />
      </Routes>
      <footer>
        <p>{site.name}</p>
      </footer>
    </BrowserRouter>
  )
}
