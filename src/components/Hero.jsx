import { site } from "../content.js"

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <p className="role">{site.role}</p>
      <h1 id="hero-name">
        {site.name.split(" ").map((part) => (
          <span key={part}>{part}</span>
        ))}
      </h1>
      <p className="place">{site.place}</p>
      <p className="intro">{site.intro}</p>
    </section>
  )
}
