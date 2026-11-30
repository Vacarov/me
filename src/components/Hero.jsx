import { site } from "../content.js"

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <p className="role">{site.role}</p>
      <h1 id="hero-name">{site.name}</h1>
      <p className="intro">{site.intro}</p>
    </section>
  )
}
