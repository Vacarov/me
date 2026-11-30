import { site } from "../content.js"

export default function Projects() {
  return (
    <section className="projects" id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{site.projects.heading}</h2>
      <ul className="project-list">
        {site.projects.items.map((project) => (
          <li key={project.title}>
            <p className="meta">{project.meta}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
