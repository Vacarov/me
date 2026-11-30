import { site } from "../content.js"

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <h2 id="contact-heading">{site.contact.heading}</h2>
      <p className="contact-line">{site.contact.line}</p>
      <ul className="contact-links">
        {site.contact.links.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </section>
  )
}
