import { useState } from "react"

const CUPS = [
  { kind: "dark", label: "Dark" },
  { kind: "dark-grey", label: "Dark grey" },
  { kind: "easy-grey", label: "Easy grey" },
  { kind: "white", label: "White" },
  { kind: "easy-grey", label: "Easy grey" },
  { kind: "dark-grey", label: "Dark grey" },
  { kind: "dark", label: "Dark" },
]

const LIMIT = 30

function makePlayer(name) {
  return {
    name,
    ready: false,
    locked: false,
    cups: Array(CUPS.length).fill(null),
    stock: Array(10).fill(2),
  }
}

function review(cups) {
  const sum = cups.reduce((total, coin) => total + (coin ?? 0), 0)
  const breaks = []
  for (let index = 1; index < cups.length; index += 1) {
    const previous = cups[index - 1]
    const current = cups[index]
    if (previous != null && current != null && current < previous) {
      breaks.push(index)
    }
  }
  const complete = cups.every((coin) => coin != null)
  return {
    sum,
    breaks,
    complete,
    valid: complete && breaks.length === 0 && sum <= LIMIT,
  }
}

export default function SetShow() {
  const [players, setPlayers] = useState(() => [
    makePlayer("Player 1"),
    makePlayer("Player 2"),
  ])
  const [selected, setSelected] = useState(null)
  const started = players.every((player) => player.ready)

  function markReady(index) {
    setPlayers((current) =>
      current.map((player, playerIndex) =>
        playerIndex === index ? { ...player, ready: true } : player,
      ),
    )
  }

  function chooseCoin(playerIndex, value) {
    const player = players[playerIndex]
    if (player.locked || player.stock[value] === 0) return
    setSelected((current) =>
      current?.playerIndex === playerIndex && current.value === value
        ? null
        : { playerIndex, value },
    )
  }

  function placeCoin(playerIndex, cupIndex) {
    const player = players[playerIndex]
    if (player.locked) return
    if (!selected || selected.playerIndex !== playerIndex) {
      const sitting = player.cups[cupIndex]
      if (sitting == null) return
      setPlayers((current) =>
        current.map((item, index) => {
          if (index !== playerIndex) return item
          const stock = [...item.stock]
          const cups = [...item.cups]
          stock[sitting] += 1
          cups[cupIndex] = null
          return { ...item, stock, cups }
        }),
      )
      return
    }

    if (player.stock[selected.value] === 0) return
    setPlayers((current) =>
      current.map((item, index) => {
        if (index !== playerIndex) return item
        const stock = [...item.stock]
        const cups = [...item.cups]
        const sitting = cups[cupIndex]
        if (sitting != null) stock[sitting] += 1
        stock[selected.value] -= 1
        cups[cupIndex] = selected.value
        return { ...item, stock, cups }
      }),
    )
    if (player.stock[selected.value] === 1) setSelected(null)
  }

  function lockPlayer(playerIndex) {
    if (!review(players[playerIndex].cups).valid) return
    setPlayers((current) =>
      current.map((player, index) =>
        index === playerIndex ? { ...player, locked: true } : player,
      ),
    )
    setSelected((current) =>
      current?.playerIndex === playerIndex ? null : current,
    )
  }

  if (!started) {
    return (
      <section className="set-show" aria-labelledby="set-show-title">
        <p className="role">Two players</p>
        <h1 id="set-show-title">Set Show &amp; Bet</h1>
        <p className="set-show-lead">
          The table opens when both players are ready.
        </p>
        <div className="ready-row">
          {players.map((player, index) => (
            <button
              key={player.name}
              type="button"
              className={player.ready ? "ready-button is-ready" : "ready-button"}
              onClick={() => markReady(index)}
              disabled={player.ready}
              data-ready={index}
            >
              {player.ready ? `${player.name} is ready` : `${player.name}, ready`}
            </button>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="set-show" aria-labelledby="set-show-title">
      <p className="role">Set your cups</p>
      <h1 id="set-show-title">Set Show &amp; Bet</h1>
      <p className="set-show-lead">
        Each player has seven cups, left to right: dark, dark grey, easy grey,
        white, easy grey, dark grey, dark. Put one coin in every cup. From the
        left, each coin must equal the one before it or go higher. The coins
        must add up to {LIMIT} or less. You have two coins of each number from
        0 to 9.
      </p>
      <div className="player-boards">
        {players.map((player, playerIndex) => {
          const status = review(player.cups)
          return (
            <article
              key={player.name}
              className={player.locked ? "player-board is-locked" : "player-board"}
            >
              <header className="player-board-head">
                <h2>{player.name}</h2>
                <p className={status.sum > LIMIT ? "sum is-over" : "sum"}>
                  Sum {status.sum} / {LIMIT}
                </p>
              </header>
              <ol className="cups">
                {CUPS.map((cup, cupIndex) => {
                  const coin = player.cups[cupIndex]
                  const broken = status.breaks.includes(cupIndex)
                  return (
                    <li key={`${cup.kind}-${cupIndex}`}>
                      <button
                        type="button"
                        className={`cup cup-${cup.kind}${broken ? " is-broken" : ""}`}
                        onClick={() => placeCoin(playerIndex, cupIndex)}
                        disabled={player.locked}
                        aria-label={`${cup.label} cup${coin == null ? ", empty" : `, coin ${coin}`}`}
                        data-cup={`${playerIndex}-${cupIndex}`}
                      >
                        <span className="cup-rim" aria-hidden="true" />
                        {coin == null ? (
                          <span className="cup-empty">Empty</span>
                        ) : (
                          <span className="coin">{coin}</span>
                        )}
                      </button>
                      <span className="cup-label">{cup.label}</span>
                    </li>
                  )
                })}
              </ol>
              <div className="coin-tray" role="group" aria-label={`${player.name} coins`}>
                {player.stock.map((count, value) => {
                  const active =
                    selected?.playerIndex === playerIndex && selected.value === value
                  return (
                    <button
                      key={value}
                      type="button"
                      className={active ? "tray-coin is-selected" : "tray-coin"}
                      onClick={() => chooseCoin(playerIndex, value)}
                      disabled={player.locked || count === 0}
                      aria-pressed={active}
                      data-coin={`${playerIndex}-${value}`}
                    >
                      <span className="coin">{value}</span>
                      <span className="coin-count">×{count}</span>
                    </button>
                  )
                })}
              </div>
              <div className="setup-notes">
                {!status.complete && <p>Each cup still needs one coin.</p>}
                {status.breaks.length > 0 && (
                  <p>From the left, each coin must stay the same or go up.</p>
                )}
                {status.sum > LIMIT && (
                  <p>The coins add up to {status.sum}. The limit is {LIMIT}.</p>
                )}
                {player.locked && <p className="is-set">Cups are set.</p>}
              </div>
              <button
                type="button"
                className="lock-button"
                onClick={() => lockPlayer(playerIndex)}
                disabled={!status.valid || player.locked}
                data-lock={playerIndex}
              >
                {player.locked ? "Cups are set" : "Set these cups"}
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}
