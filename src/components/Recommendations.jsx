import { useEffect, useRef, useState } from "react"
import { site } from "../content.js"

const { recommendations } = site

function CountUp({ value, run }) {
  const target = Number.parseInt(value, 10)
  const numeric = String(target) === value
  const animate =
    numeric && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const [shown, setShown] = useState(animate ? 0 : value)

  useEffect(() => {
    if (!animate || !run) return
    let frame
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / 1100, 1)
      setShown(Math.round(target * (1 - (1 - progress) ** 3)))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [animate, run, target])

  return shown
}

function Paragraph({ text, highlight }) {
  if (!highlight || !text.includes(highlight)) return text
  const [before, after] = text.split(highlight)
  return (
    <>
      {before}
      <mark>{highlight}</mark>
      {after}
    </>
  )
}

function Letter({ letter, run }) {
  const { author } = letter

  return (
    <article className="letter" aria-label={`${letter.title} from ${author.name}`}>
      <header className="letter-head">
        <span className="letter-monogram" aria-hidden="true">
          {author.org.charAt(0)}
        </span>
        <div>
          <p className="letter-org">{author.org}</p>
          <p className="letter-date">{letter.date}</p>
        </div>
        <span className="letter-stamp" aria-hidden="true">
          Recommended
        </span>
      </header>

      <ul className="letter-facts">
        {letter.facts.map((fact) => (
          <li key={fact.label}>
            <strong>
              <CountUp value={fact.value} run={run} />
            </strong>
            <span>{fact.label}</span>
          </li>
        ))}
      </ul>

      <div className="letter-body">
        <h3>{letter.title}</h3>
        <p>{letter.salutation}</p>
        {letter.paragraphs.map((text, index) => (
          <p key={text} style={{ "--i": index + 1 }}>
            <Paragraph text={text} highlight={letter.highlight} />
          </p>
        ))}
      </div>

      <footer className="letter-sign">
        <p>{letter.signoff}</p>
        <p className="letter-signature" aria-hidden="true">
          {author.name}
        </p>
        <p className="letter-author">{author.name}</p>
        <p>{author.role}</p>
        <p>{author.org}</p>
        <a href={`mailto:${author.email}`}>{author.email}</a>
      </footer>
    </article>
  )
}

export default function Recommendations() {
  const dialog = useRef(null)
  const [activeId, setActiveId] = useState(recommendations.letters[0]?.id)
  const [openCount, setOpenCount] = useState(0)
  const active = recommendations.letters.find((letter) => letter.id === activeId)

  useEffect(() => {
    const node = dialog.current
    if (!node) return
    const closeOnBackdrop = (event) => {
      if (event.target === node) node.close()
    }
    node.addEventListener("click", closeOnBackdrop)
    return () => node.removeEventListener("click", closeOnBackdrop)
  }, [])

  const open = () => {
    setOpenCount((count) => count + 1)
    dialog.current?.showModal()
  }

  return (
    <>
      <button type="button" className="nav-recommendations" onClick={open}>
        {recommendations.label}
        <span className="nav-count" aria-label={`${recommendations.letters.length} letters`}>
          {recommendations.letters.length}
        </span>
      </button>
      <dialog
        ref={dialog}
        className="recommendations-dialog"
        aria-labelledby="recommendations-title"
      >
        <div className="recommendations-body">
          <div className="recommendations-top">
            <div>
              <p className="role">{recommendations.eyebrow}</p>
              <h2 id="recommendations-title">{recommendations.label}</h2>
            </div>
            <form method="dialog">
              <button type="submit" className="dialog-x" aria-label="Close">
                ×
              </button>
            </form>
          </div>

          <ul className="letter-tabs" aria-label={recommendations.eyebrow}>
            {recommendations.letters.map((letter) => (
              <li key={letter.id}>
                <button
                  type="button"
                  aria-pressed={letter.id === activeId}
                  onClick={() => {
                    setActiveId(letter.id)
                    setOpenCount((count) => count + 1)
                  }}
                >
                  <strong>{letter.author.name}</strong>
                  <span>{letter.author.org}</span>
                </button>
              </li>
            ))}
            <li className="letter-tab-upcoming">
              <span className="status-dot" aria-hidden="true" />
              {recommendations.upcoming}
            </li>
          </ul>

          {active && (
            <div className="letter-stage" key={`${active.id}-${openCount}`}>
              <Letter letter={active} run={openCount > 0} />
            </div>
          )}

          {active?.file && (
            <a className="letter-download" href={active.file.href} download={active.file.name}>
              <span className="letter-download-icon" aria-hidden="true">
                ↓
              </span>
              <span>
                <strong>{recommendations.downloadLabel}</strong>
                <small>
                  {active.file.type} · {active.file.size}
                </small>
              </span>
            </a>
          )}
        </div>
      </dialog>
    </>
  )
}
