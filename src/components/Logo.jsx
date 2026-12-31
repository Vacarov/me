import { useId } from "react"
import { site } from "../content.js"

export default function Logo({ size = 36, className }) {
  const id = `vv${useId().replace(/[^\w-]/g, "")}`
  const stroke = `${id}-stroke`
  const frame = `${id}-frame`

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label={site.name}
    >
      <defs>
        <linearGradient id={stroke} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--glow-amber)" />
          <stop offset="55%" stopColor="var(--accent)" />
          <stop offset="100%" stopColor="var(--glow-rose)" />
        </linearGradient>
        <linearGradient id={frame} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--glow-rose)" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="13"
        fill="var(--bg-raised)"
        stroke={`url(#${frame})`}
        strokeWidth="1.5"
      />
      <g fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 15 L19 33 L27 15" stroke="var(--ink)" />
        <path d="M21 15 L29 33 L37 15" stroke={`url(#${stroke})`} />
      </g>
    </svg>
  )
}
