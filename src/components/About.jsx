import { site } from "../content.js"

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">{site.about.heading}</h2>
      {site.about.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  )
}
