import { useRef } from "react"
import { site } from "../content.js"

export default function Testimonials() {
  const dialog = useRef(null)

  return (
    <>
      <button
        type="button"
        className="nav-testimonials"
        onClick={() => dialog.current?.showModal()}
      >
        Testimonials
      </button>
      <dialog
        ref={dialog}
        className="testimonials-dialog"
        aria-labelledby="testimonials-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="testimonials-body">
          <p className="role">Kind words</p>
          <h2 id="testimonials-title">Testimonials</h2>
          {site.testimonials.length === 0 ? (
            <p className="testimonials-empty">
              Testimonials from colleagues are on their way — check back soon.
            </p>
          ) : (
            <ul className="testimonials-list">
              {site.testimonials.map((item) => (
                <li key={item.name}>
                  <blockquote>{item.quote}</blockquote>
                  <p className="meta">
                    {item.name} · {item.role}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <form method="dialog">
            <button type="submit" className="dialog-close">
              Close
            </button>
          </form>
        </div>
      </dialog>
    </>
  )
}
