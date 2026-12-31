import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { site } from "../content.js"
import Logo from "./Logo.jsx"
import Recommendations from "./Recommendations.jsx"

export default function Header() {
  const [current, setCurrent] = useState("")

  useEffect(() => {
    const sections = site.nav
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) setCurrent(visible.target.id)
      },
      { rootMargin: "-10% 0% -70% 0%", threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <Logo size={38} />
      </Link>
      <nav aria-label="Sections">
        <ul className="nav-sections">
          {site.nav.map((item) => (
            <li key={item.id}>
              <Link
                to={{ pathname: "/", hash: `#${item.id}` }}
                aria-current={current === item.id ? "true" : undefined}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="nav-aside">
          <li>
            <NavLink
              to="/games"
              className={({ isActive }) =>
                isActive ? "nav-games is-active" : "nav-games"
              }
            >
              {site.gamesLabel}
            </NavLink>
          </li>
          <li>
            <Recommendations />
          </li>
        </ul>
      </nav>
    </header>
  )
}
