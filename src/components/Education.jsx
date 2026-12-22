import { site } from "../content.js"

export default function Education() {
  return (
    <section className="education" id="education" aria-labelledby="education-heading">
      <h2 id="education-heading">{site.education.heading}</h2>
      <ol className="roles">
        {site.education.items.map((item) => (
          <li key={item.title}>
            <p className="period">{item.period}</p>
            <div>
              <h3>{item.title}</h3>
              <p className="role-location">{item.org}</p>
              <p>{item.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="honors-heading">{site.education.honors.heading}</h3>
      <ul className="honors">
        {site.education.honors.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}
