import { site } from "../content.js"

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">{site.about.heading}</h2>
      {site.about.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      <ul className="languages">
        {site.about.languages.map((language) => (
          <li key={language.name}>
            <span className="language-name">{language.name}</span>
            <span className="language-level">{language.level}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
