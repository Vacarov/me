import { Link } from "react-router-dom"
import { site } from "../content.js"

export default function Games() {
  return (
    <main className="games-page">
      <p className="role">Games</p>
      <h1>Beat me</h1>
      <ul className="game-list">
        {site.games.map((game) => (
          <li key={game.slug}>
            <Link to={`/games/${game.slug}`}>
              <p className="meta">{game.players}</p>
              <h2>{game.title}</h2>
              <p>{game.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
