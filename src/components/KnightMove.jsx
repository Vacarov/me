import { useState } from "react"

const SIZES = [5, 6, 7, 8]
const KNIGHT_DELTAS = [
  [-2, -1],
  [-2, 1],
  [-1, -2],
  [-1, 2],
  [1, -2],
  [1, 2],
  [2, -1],
  [2, 1],
]

function squareKey(row, column) {
  return `${row}-${column}`
}

function legalMoves(size, path) {
  const current = path.at(-1)
  if (!current) return []
  const visited = new Set(path.map(([row, column]) => squareKey(row, column)))
  const [row, column] = current
  return KNIGHT_DELTAS.map(([dRow, dColumn]) => [row + dRow, column + dColumn]).filter(
    ([nextRow, nextColumn]) =>
      nextRow >= 0 &&
      nextColumn >= 0 &&
      nextRow < size &&
      nextColumn < size &&
      !visited.has(squareKey(nextRow, nextColumn)),
  )
}

export default function KnightMove() {
  const [size, setSize] = useState(8)
  const [path, setPath] = useState([])

  const total = size * size
  const current = path.at(-1) ?? null
  const legal = legalMoves(size, path)
  const legalKeys = new Set(legal.map(([row, column]) => squareKey(row, column)))
  const passed = path.length === total
  const stuck = current && !passed && legal.length === 0
  const stepOf = new Map(path.map(([row, column], index) => [squareKey(row, column), index + 1]))

  function chooseSize(nextSize) {
    setSize(nextSize)
    setPath([])
  }

  function reset() {
    setPath([])
  }

  function undo() {
    setPath((currentPath) => currentPath.slice(0, -1))
  }

  function play(row, column) {
    if (passed) return
    if (!current) {
      setPath([[row, column]])
      return
    }
    if (!legalKeys.has(squareKey(row, column))) return
    setPath((currentPath) => [...currentPath, [row, column]])
  }

  return (
    <section className="knight-move" aria-labelledby="knight-title">
      <p className="role">One player</p>
      <h1 id="knight-title">Knight Move</h1>
      <p className="set-show-lead">
        Choose a board, then set the knight on a square. Move it as a knight.
        Every square it leaves is passed and closed. The game is passed when
        the knight has been on every square.
      </p>
      <div className="size-row" role="group" aria-label="Board size">
        {SIZES.map((option) => (
          <button
            key={option}
            type="button"
            className={option === size ? "size-button is-selected" : "size-button"}
            onClick={() => chooseSize(option)}
            aria-pressed={option === size}
          >
            {option}×{option}
          </button>
        ))}
      </div>
      <div className="knight-toolbar">
        <p className={passed ? "sum is-victory" : "sum"}>
          {passed ? "Passed" : `${path.length} of ${total}`}
        </p>
        <div className="knight-actions">
          <button
            type="button"
            className="reset-button"
            onClick={undo}
            disabled={path.length === 0}
          >
            Undo
          </button>
          <button
            type="button"
            className="reset-button"
            onClick={reset}
            disabled={path.length === 0}
          >
            Reset
          </button>
        </div>
      </div>
      {!current && <p className="knight-hint">Choose a square for the knight.</p>}
      {stuck && (
        <p className="knight-hint is-stuck">
          The knight has no open move. Reset and try another path.
        </p>
      )}
      {passed && <p className="knight-hint is-passed">The knight passed through the whole board.</p>}
      <div
        className="chessboard"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${size}, minmax(0, 1fr))`,
        }}
        role="grid"
        aria-label={`${size} by ${size} board`}
      >
        {Array.from({ length: size }, (_, row) =>
          Array.from({ length: size }, (_, column) => {
            const key = squareKey(row, column)
            const step = stepOf.get(key)
            const isCurrent = current?.[0] === row && current?.[1] === column
            const isPassed = step != null && !isCurrent
            const isLegal = legalKeys.has(key)
            const tone = (row + column) % 2 === 0 ? "light" : "dark"
            return (
              <button
                key={key}
                type="button"
                role="gridcell"
                className={[
                  "board-square",
                  `is-${tone}`,
                  isPassed ? "is-passed" : "",
                  isLegal ? "is-legal" : "",
                  isCurrent ? "is-current" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => play(row, column)}
                disabled={passed || (current && !isCurrent && !isLegal)}
                aria-label={
                  isCurrent
                    ? `Knight on row ${row + 1}, column ${column + 1}`
                    : isPassed
                      ? `Passed square, row ${row + 1}, column ${column + 1}`
                      : `Row ${row + 1}, column ${column + 1}`
                }
                data-square={key}
              >
                {isCurrent ? <Knight /> : isPassed ? <span className="passed-mark">{step}</span> : null}
              </button>
            )
          }),
        )}
      </div>
    </section>
  )
}

function Knight() {
  return (
    <svg className="knight-icon" viewBox="0 0 45 45" aria-hidden="true">
      <path
        fill="currentColor"
        d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"
      />
      <path
        fill="currentColor"
        d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3"
      />
      <path fill="currentColor" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" />
      <path fill="currentColor" d="M15 39h16v2H15z" />
    </svg>
  )
}
