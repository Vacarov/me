import { Link, useParams } from "react-router-dom"
import { site } from "../content.js"
import KnightMove from "./KnightMove.jsx"
import SetShow from "./SetShow.jsx"
import "../knight-move.css"
import "../set-show.css"

export default function Game() {
  const { slug } = useParams()
  const game = site.games.find((item) => item.slug === slug)

  if (!game) {
    return (
      <main className="game-page">
        <p className="role">Games</p>
        <h1>That game is not here</h1>
        <Link className="back-link" to="/games">
          Back to games
        </Link>
      </main>
    )
  }

  const play = {
    "knight-move": KnightMove,
    "set-show-bet": SetShow,
  }[game.slug]

  if (play) {
    const Play = play
    return (
      <main className="game-page">
        <Link className="back-link" to="/games">
          All games
        </Link>
        <Play />
      </main>
    )
  }

  return (
    <main className="game-page">
      <Link className="back-link" to="/games">
        All games
      </Link>
      <p className="role">Game</p>
      <h1>{game.title}</h1>
      <p className="contact-line">{game.summary}</p>
    </main>
  )
}
