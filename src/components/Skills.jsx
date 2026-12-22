import { site } from "../content.js"

export default function Skills() {
  return (
    <section className="skills" id="skills" aria-labelledby="skills-heading">
      <h2 id="skills-heading">{site.skills.heading}</h2>
      <ul className="skill-domains">
        {site.skills.domains.map((domain) => (
          <li key={domain.name}>
            <h3>{domain.name}</h3>
            <dl>
              {domain.levels.map((level) => (
                <div key={level.label} className="skill-level">
                  <dt>{level.label}</dt>
                  <dd>
                    <ul className="skill-tags">
                      {level.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  )
}
