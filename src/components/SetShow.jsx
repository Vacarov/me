import { useEffect, useRef, useState } from "react"
import { useSearchParams } from "react-router-dom"
import {
  CUPS,
  LIMIT,
  NAMES,
  ROUNDS,
  WIN_AT,
  cupColor,
  coinFor,
  emptyCups,
  freshMatch,
  makeStock,
  matchWord,
  reduce,
  review,
  roundWord,
} from "../setShowGame.js"
import { hostKey, makeTableCode, openTable, tableUrl } from "../setShowRoom.js"

function saveKey(code) {
  return `set-show-state:${code}`
}

function loadSaved(code) {
  try {
    const raw = sessionStorage.getItem(saveKey(code))
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function bootSave() {
  const code = new URLSearchParams(window.location.search).get("table")
  return code ? loadSaved(code.toUpperCase()) : null
}

export default function SetShow() {
  const [searchParams, setSearchParams] = useSearchParams()
  const table = (searchParams.get("table") || "").toUpperCase()
  const [forceGuest, setForceGuest] = useState(false)
  const asHost =
    Boolean(table) &&
    !forceGuest &&
    sessionStorage.getItem(hostKey(table)) === "1"
  const seat = asHost ? 0 : 1
  const other = 1 - seat

  const [joinCode, setJoinCode] = useState("")
  const [copied, setCopied] = useState(false)
  const [linkError, setLinkError] = useState("")
  const [connected, setConnected] = useState(false)
  const [seenPeer, setSeenPeer] = useState(false)
  const [waiting, setWaiting] = useState(Boolean(table) && asHost)
  const [selected, setSelected] = useState(null)
  const [myCups, setMyCups] = useState(() => bootSave()?.myCups ?? emptyCups())
  const [stock, setStock] = useState(() => bootSave()?.stock ?? makeStock())
  const [match, setMatch] = useState(() => bootSave()?.match ?? freshMatch())

  const sendRef = useRef(() => false)

  useEffect(() => {
    if (!table) return undefined

    const room = openTable({
      code: table,
      asHost,
      onMessage(action) {
        if (action?.type === "sync") {
          if (!asHost && action.match) setMatch(action.match)
          return
        }
        if (action?.type === "restart") {
          setMyCups(emptyCups())
          setStock(makeStock())
          setSelected(null)
        }
        setMatch((current) => reduce(current, action))
      },
      onPeerChange(next) {
        setConnected(Boolean(next.connected))
        setWaiting(Boolean(next.waiting) && !next.connected)
        if (next.connected) {
          setSeenPeer(true)
          setLinkError("")
        }
      },
      onError(error) {
        if (asHost && error?.type === "unavailable-id") {
          sessionStorage.removeItem(hostKey(table))
          setForceGuest(true)
          return
        }
        setLinkError(error.message || "Could not open this table.")
      },
    })

    sendRef.current = room.send
    return () => {
      sendRef.current = () => false
      room.destroy()
    }
  }, [table, asHost])

  useEffect(() => {
    if (connected && asHost) sendRef.current({ type: "sync", match })
  }, [connected, asHost, match])

  useEffect(() => {
    if (!table) return
    sessionStorage.setItem(
      saveKey(table),
      JSON.stringify({ match, myCups, stock }),
    )
  }, [table, match, myCups, stock])

  function dispatch(action) {
    setMatch((current) => reduce(current, action))
    sendRef.current(action)
  }

  function openHostTable() {
    const code = makeTableCode()
    sessionStorage.setItem(hostKey(code), "1")
    setMatch(freshMatch())
    setMyCups(emptyCups())
    setStock(makeStock())
    setSelected(null)
    setSeenPeer(false)
    setForceGuest(false)
    setSearchParams({ table: code })
  }

  function joinTable(event) {
    event.preventDefault()
    const code = joinCode.trim().toUpperCase()
    if (code.length < 4) return
    sessionStorage.removeItem(hostKey(code))
    setMatch(freshMatch())
    setMyCups(emptyCups())
    setStock(makeStock())
    setSelected(null)
    setSeenPeer(false)
    setForceGuest(true)
    setSearchParams({ table: code })
  }

  function leaveTable() {
    if (table) sessionStorage.removeItem(hostKey(table))
    sessionStorage.removeItem(saveKey(table))
    setConnected(false)
    setSeenPeer(false)
    setForceGuest(false)
    setWaiting(false)
    setLinkError("")
    setMatch(freshMatch())
    setMyCups(emptyCups())
    setStock(makeStock())
    setSelected(null)
    setSearchParams({})
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(tableUrl(table))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setLinkError("Copy the table code by hand if the link will not copy.")
    }
  }

  function chooseCoin(value) {
    if (match.phase !== "setup" || match.locked[seat] || stock[value] === 0) return
    setSelected((current) => (current === value ? null : value))
  }

  function placeCoin(cupIndex) {
    if (match.phase !== "setup" || match.locked[seat]) return
    if (selected == null) {
      const sitting = myCups[cupIndex]
      if (sitting == null) return
      setStock((current) => {
        const next = [...current]
        next[sitting] += 1
        return next
      })
      setMyCups((current) => {
        const next = [...current]
        next[cupIndex] = null
        return next
      })
      return
    }
    if (stock[selected] === 0) return
    setStock((current) => {
      const next = [...current]
      const sitting = myCups[cupIndex]
      if (sitting != null) next[sitting] += 1
      next[selected] -= 1
      return next
    })
    setMyCups((current) => {
      const next = [...current]
      next[cupIndex] = selected
      return next
    })
    if (stock[selected] === 1) setSelected(null)
  }

  function lockCups() {
    if (!review(myCups).valid || match.locked[seat]) return
    setSelected(null)
    dispatch({ type: "lock", seat, cups: myCups })
  }

  function restartMatch() {
    if (match.phase !== "over") return
    setMyCups(emptyCups())
    setStock(makeStock())
    setSelected(null)
    dispatch({ type: "restart" })
  }

  function playCup(cupIndex) {
    if (match.phase !== "play" || match.used[seat][cupIndex]) return
    const coin = myCups[cupIndex]
    if (coin == null) return
    if (!match.lead && match.leader === seat) {
      dispatch({ type: "lead", seat, cupIndex, coin })
      return
    }
    if (match.lead && match.leader !== seat) {
      dispatch({ type: "respond", seat, cupIndex, coin })
    }
  }

  if (!table) {
    return (
      <section className="set-show" aria-labelledby="set-show-title">
        <p className="role">Two devices · two players</p>
        <h1 id="set-show-title">Set Show &amp; Bet</h1>
        <p className="set-show-lead">
          Open a table on one device and send the link to the other. Each of you
          sets cups in secret. Then up to seven rounds: a different player shows
          a cup first each time. The other sees the cup color, not where it sat.
          Equal coins give no points. First to {WIN_AT} rounds wins. After seven
          rounds a tie stays a tie.
        </p>
        <div className="lobby-actions">
          <button type="button" className="ready-button" onClick={openHostTable}>
            Open a table
          </button>
          <form className="join-form" onSubmit={joinTable}>
            <label htmlFor="table-code">Join with a table code</label>
            <div className="join-row">
              <input
                id="table-code"
                value={joinCode}
                onChange={(event) =>
                  setJoinCode(event.target.value.toUpperCase())
                }
                maxLength={8}
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck="false"
                placeholder="CODE"
              />
              <button type="submit" className="lock-button">
                Sit down
              </button>
            </div>
          </form>
        </div>
      </section>
    )
  }

  const status = review(myCups)
  const together = connected
  const myTurnToLead = match.phase === "play" && !match.lead && match.leader === seat
  const myTurnToAnswer =
    match.phase === "play" && match.lead && match.leader !== seat
  const canPickCup = myTurnToLead || myTurnToAnswer
  const mover = match.lead ? 1 - match.leader : match.leader

  let headline = "Waiting for the other player."
  if (linkError) headline = linkError
  else if (!together && seenPeer) headline = `${NAMES[other]} left the table.`
  else if (!together && waiting) headline = "Table is open. Waiting for Player 2."
  else if (!together) headline = "Looking for Player 1…"
  else if (match.phase === "ready") {
    headline = match.ready[seat]
      ? `Waiting for ${NAMES[other]} to be ready.`
      : "Both of you are here. Click ready when you are."
  } else if (match.phase === "setup") {
    headline = match.locked[seat]
      ? `Cups are set. Waiting for ${NAMES[other]}.`
      : `${NAMES[other]} cannot see your cups. Set them in secret.`
  } else if (match.phase === "play") {
    const starter = NAMES[match.leader]
    if (match.lead) {
      const color = CUPS[match.lead.cupIndex].label.toLowerCase()
      headline = `${starter} showed a ${color} cup. Only the color is visible. ${NAMES[1 - match.leader]}, choose one of your cups.`
    } else {
      headline = `Round ${match.history.length + 1}: ${starter} shows a cup first.`
    }
  } else if (match.phase === "over") {
    headline = matchWord(match.scores, seat)
  }

  return (
    <section className="set-show" aria-labelledby="set-show-title">
      <p className="role">You are {NAMES[seat]}</p>
      <h1 id="set-show-title">Set Show &amp; Bet</h1>
      <p className="set-show-lead">{headline}</p>

      {together && match.phase === "play" && (
        <p
          className={canPickCup ? "turn-banner is-yours" : "turn-banner"}
          role="status"
          aria-live="assertive"
        >
          {canPickCup
            ? myTurnToLead
              ? "Your move: show a cup."
              : "Your move: choose one of your cups."
            : `Waiting for ${NAMES[mover]}.`}
        </p>
      )}

      <div
        className={together ? "presence is-live" : "presence"}
        role="status"
      >
        {together
          ? `${NAMES[other]} is at the table.`
          : seenPeer
            ? `${NAMES[other]} left the table.`
            : waiting
              ? "Player 2 has not entered yet."
              : "Player 1 has not entered yet."}
      </div>

      {together && match.phase !== "ready" && (
        <div className="scoreboard" aria-live="polite">
          <p>
            <span>{NAMES[0]}</span>
            <strong>{match.scores[0]}</strong>
          </p>
          <p className="score-mid">
            {match.phase === "over"
              ? "Final"
              : `Round ${Math.min(match.history.length + 1, ROUNDS)} · first to ${WIN_AT}`}
          </p>
          <p>
            <span>{NAMES[1]}</span>
            <strong>{match.scores[1]}</strong>
          </p>
        </div>
      )}

      {match.last && (
        <p className={`round-result ${resultTone(match.last.winner, seat)}`}>
          {roundWord(match.last.winner, seat)}
        </p>
      )}

      {together && match.phase === "ready" && (
        <div className="ready-row">
          <button
            type="button"
            className={match.ready[seat] ? "ready-button is-ready" : "ready-button"}
            onClick={() => dispatch({ type: "ready", seat })}
            disabled={match.ready[seat]}
          >
            {match.ready[seat] ? "You are ready" : "Ready"}
          </button>
          <p className={match.ready[other] ? "peer-ready is-ready" : "peer-ready"}>
            {match.ready[other]
              ? `${NAMES[other]} is ready`
              : `Waiting for ${NAMES[other]}`}
          </p>
        </div>
      )}

      {together && match.phase !== "ready" && (
        <div className="player-boards">
          <Board
            title="Your cups"
            seat={seat}
            match={match}
            cups={myCups}
            mine
            toMove={match.phase === "play" && mover === seat}
            playable={match.phase === "play" && canPickCup}
            interactive={
              match.phase === "setup"
                ? !match.locked[seat]
                : match.phase === "play" && canPickCup
            }
            onCup={match.phase === "setup" ? placeCoin : playCup}
            setup={
              match.phase === "setup" && !match.locked[seat]
                ? {
                    stock,
                    selected,
                    status,
                    onChoose: chooseCoin,
                    onLock: lockCups,
                  }
                : null
            }
          />
          <Board
            title={`${NAMES[other]}'s cups`}
            seat={other}
            match={match}
            cups={
              match.phase === "over" && match.cups?.[other]
                ? match.cups[other]
                : emptyCups()
            }
            mine={false}
            toMove={match.phase === "play" && mover === other}
            interactive={false}
          />
        </div>
      )}

      {match.phase === "over" && (
        <div className="match-end">
          <p className={`match-winner ${resultTone(leadingScore(match.scores), seat)}`}>
            {matchWord(match.scores, seat)}
          </p>
          <button type="button" className="ready-button" onClick={restartMatch}>
            Restart
          </button>
        </div>
      )}

      <div className="table-tools">
        <p className="table-code">
          Table code <strong>{table}</strong>
        </p>
        <button type="button" className="text-button" onClick={copyLink}>
          {copied ? "Link copied" : "Copy table link"}
        </button>
        <button type="button" className="text-button" onClick={leaveTable}>
          Leave table
        </button>
      </div>
    </section>
  )
}

function leadingScore(scores) {
  if (scores[0] === scores[1]) return null
  return scores[0] > scores[1] ? 0 : 1
}

function resultTone(winner, seat) {
  if (winner == null) return "is-tie"
  return winner === seat ? "is-win" : "is-loss"
}

function playedLast(match, seat, cupIndex) {
  const last = match.last
  if (!last) return false
  return (
    (last.lead.seat === seat && last.lead.cupIndex === cupIndex) ||
    (last.respond.seat === seat && last.respond.cupIndex === cupIndex)
  )
}

function CupMark({ revealed }) {
  if (revealed) {
    return (
      <span className="cup-mark is-check" aria-label="Revealed">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M5 12.5 9.5 17 19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    )
  }

  return (
    <span className="cup-mark is-cross" aria-label="Not revealed">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 7 17 17M17 7 7 17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

function Board({
  title,
  seat,
  match,
  cups,
  mine,
  interactive,
  playable,
  toMove,
  onCup,
  setup,
}) {
  const status = review(cups)
  const boardClass = [
    "player-board",
    match.locked[seat] ? "is-locked" : "",
    toMove ? "is-turn" : "",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <article className={boardClass}>
      <header className="player-board-head">
        <h2>{title}</h2>
        {mine && match.phase === "setup" && (
          <p className={status.sum > LIMIT ? "sum is-over" : "sum"}>
            Sum {status.sum} / {LIMIT}
          </p>
        )}
        {!mine && match.phase === "setup" && (
          <p className="sum">{match.locked[seat] ? "Cups are set" : "Setting cups"}</p>
        )}
        {match.phase === "play" && (
          <p className={mine && toMove ? "sum is-turn-label" : "sum"}>
            {mine && toMove ? "Your move" : toMove ? "Their move" : "Waiting"}
          </p>
        )}
      </header>
      {!mine && match.phase === "play" && (
        <div className="show-slot">
          {match.lead?.seat === seat ? (
            <>
              <div
                className={`cup cup-${cupColor(match.lead.cupIndex).kind} is-revealing`}
                aria-hidden="true"
              >
                <span className="cup-rim" />
              </div>
              <p className="show-slot-label">
                {cupColor(match.lead.cupIndex).label} · coin hidden
              </p>
            </>
          ) : (
            <>
              <div className="show-slot-stage" aria-hidden="true" />
              <p className="show-slot-label">Shown cup</p>
            </>
          )}
        </div>
      )}
      <ol className="cups">
        {CUPS.map((cup, cupIndex) => {
          const used = match.used[seat][cupIndex]
          const leading =
            mine && match.lead?.seat === seat && match.lead.cupIndex === cupIndex
          const justShown = playedLast(match, seat, cupIndex)
          const coin = coinFor(match, seat, cupIndex, mine, cups)
          const playing = match.phase === "play" || match.phase === "over"
          const revealed = used || leading
          const showCoin = coin != null && (mine || used || match.phase === "over")
          const broken = mine && status.breaks.includes(cupIndex)
          const classes = [
            "cup",
            `cup-${cup.kind}`,
            broken ? "is-broken" : "",
            used ? "is-used" : "",
            leading || justShown ? "is-revealing" : "",
            playable && !used ? "is-playable" : "",
            !mine && !used ? "is-secret" : "",
          ]
            .filter(Boolean)
            .join(" ")

          return (
            <li key={`${cup.kind}-${cupIndex}`}>
              <button
                type="button"
                className={classes}
                onClick={() => onCup?.(cupIndex)}
                disabled={!interactive || used}
                aria-label={`${cup.label} cup, ${
                  playing
                    ? revealed
                      ? "revealed"
                      : "not revealed"
                    : cup.label
                }${showCoin ? `, coin ${coin}` : ", coin hidden"}`}
              >
                <span className="cup-rim" aria-hidden="true" />
                {showCoin ? (
                  <span className="coin">{coin}</span>
                ) : mine && coin == null ? (
                  <span className="cup-empty">Empty</span>
                ) : null}
              </button>
              {playing ? (
                <CupMark revealed={used} />
              ) : (
                <span className="cup-label">{cup.label}</span>
              )}
            </li>
          )
        })}
      </ol>
      {setup && (
        <>
          <div className="coin-tray" role="group" aria-label="Your coins">
            {setup.stock.map((count, value) => (
              <button
                key={value}
                type="button"
                className={
                  setup.selected === value ? "tray-coin is-selected" : "tray-coin"
                }
                onClick={() => setup.onChoose(value)}
                disabled={count === 0}
                aria-pressed={setup.selected === value}
              >
                <span className="coin">{value}</span>
                <span className="coin-count">×{count}</span>
              </button>
            ))}
          </div>
          <div className="setup-notes">
            {!setup.status.complete && <p>Each cup still needs one coin.</p>}
            {setup.status.breaks.length > 0 && (
              <p>From the left, each coin must stay the same or go up.</p>
            )}
            {setup.status.sum > LIMIT && (
              <p>
                The coins add up to {setup.status.sum}. The limit is {LIMIT}.
              </p>
            )}
          </div>
          <button
            type="button"
            className="lock-button"
            onClick={setup.onLock}
            disabled={!setup.status.valid}
          >
            Set these cups
          </button>
        </>
      )}
    </article>
  )
}
