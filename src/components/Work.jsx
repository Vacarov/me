import { site } from "../content.js"

export default function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-heading">
      <h2 id="work-heading">{site.work.heading}</h2>
      <ol className="roles">
        {site.work.roles.map((role) => (
          <li key={`${role.org}-${role.title}`}>
            <p className="period">{role.period}</p>
            <div>
              <h3>
                {role.title}
                <span className="org">, {role.org}</span>
              </h3>
              <p>{role.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
