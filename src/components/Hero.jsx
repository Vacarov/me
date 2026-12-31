import { Link } from "react-router-dom"
import { site } from "../content.js"
import Logo from "./Logo.jsx"

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero-text">
        <p className="status">
          <span className="status-dot" aria-hidden="true" />
          {site.status}
        </p>
        <p className="greeting">
          {site.greeting}{" "}
          <span className="wave" aria-hidden="true">
            👋
          </span>
        </p>
        <h1 id="hero-name">
          {site.name.split(" ").map((part) => (
            <span key={part}>{part}</span>
          ))}
        </h1>
        <p className="place">
          {site.role} · {site.place}
        </p>
        <p className="intro">{site.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={site.cta.primary.href}>
            {site.cta.primary.label}
          </a>
          <Link
            className="button button-secondary"
            to={{ pathname: "/", hash: site.cta.secondary.hash }}
          >
            {site.cta.secondary.label}
          </Link>
        </div>
      </div>
      <div className="hero-mark" aria-hidden="true">
        <div className="hero-glow" />
        <Logo size={240} className="hero-logo" />
        <svg className="squiggle" viewBox="0 0 160 80" fill="none">
          <path
            d="M6 58 C 20 10, 34 10, 40 50 S 62 78, 70 34 S 92 0, 102 44 S 128 74, 154 22"
            stroke="var(--accent)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  )
}
