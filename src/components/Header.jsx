import { useEffect, useState } from "react"
import { site } from "../content.js"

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
      <a className="brand" href="#top">
        {site.name}
      </a>
      <nav aria-label="Sections">
        <ul>
          {site.nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={current === item.id ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
