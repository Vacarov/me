import { site } from "../content.js"

export default function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-heading">
      <h2 id="work-heading">{site.work.heading}</h2>
      <ol className="roles">
        {site.work.roles.map((role) => (
          <li key={`${role.org}-${role.title}`}>
            <div className="role-side">
              <p className="period">{role.period}</p>
              {role.logos ? (
                <ul className="role-logos">
                  {role.logos.map((logo) => (
                    <li key={logo.alt}>
                      <img src={logo.src} alt={logo.alt} loading="lazy" />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <div>
              <h3>
                {role.title}
                <span className="org">, {role.org}</span>
              </h3>
              {role.location ? <p className="role-location">{role.location}</p> : null}
              {role.summary ? <p>{role.summary}</p> : null}
              {role.highlights ? (
                <ul className="highlights">
                  {role.highlights.map((highlight) =>
                    typeof highlight === "string" ? (
                      <li key={highlight}>{highlight}</li>
                    ) : (
                      <li key={highlight.text} className="highlight-with-logo">
                        <img
                          className="highlight-logo"
                          src={highlight.logo.src}
                          alt={highlight.logo.alt}
                          loading="lazy"
                        />
                        <span>{highlight.text}</span>
                      </li>
                    ),
                  )}
                </ul>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
