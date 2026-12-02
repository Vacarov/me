export const CUPS = [
  { kind: "dark", label: "Dark" },
  { kind: "dark-grey", label: "Dark grey" },
  { kind: "easy-grey", label: "Easy grey" },
  { kind: "white", label: "White" },
  { kind: "easy-grey", label: "Easy grey" },
  { kind: "dark-grey", label: "Dark grey" },
  { kind: "dark", label: "Dark" },
]

export function cupColor(index) {
  return CUPS[index]
}

export const LIMIT = 30
export const ROUNDS = 7
export const WIN_AT = 4
export const NAMES = ["Player 1", "Player 2"]

export function makeStock() {
  return Array(10).fill(2)
}

export function emptyCups() {
  return Array(CUPS.length).fill(null)
}

export function emptyUsed() {
  return [Array(CUPS.length).fill(false), Array(CUPS.length).fill(false)]
}

export function freshMatch() {
  return {
    phase: "ready",
    ready: [false, false],
    locked: [false, false],
    used: emptyUsed(),
    cups: [null, null],
    lead: null,
    scores: [0, 0],
    leader: 0,
    history: [],
    last: null,
  }
}

export function review(cups) {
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

export function reduce(state, action) {
  switch (action.type) {
    case "sync":
      return action.match ?? state
    case "restart":
      if (state.phase !== "over") return state
      return freshMatch()
    case "ready": {
      if (state.phase !== "ready") return state
      const ready = [...state.ready]
      ready[action.seat] = true
      return {
        ...state,
        ready,
        phase: ready.every(Boolean) ? "setup" : "ready",
      }
    }
    case "lock": {
      if (state.phase !== "setup") return state
      const locked = [...state.locked]
      locked[action.seat] = true
      const cups = [...(state.cups ?? [null, null])]
      if (action.cups) cups[action.seat] = action.cups
      return {
        ...state,
        locked,
        cups,
        phase: locked.every(Boolean) ? "play" : "setup",
      }
    }
    case "lead": {
      if (state.phase !== "play" || state.lead) return state
      if (action.seat !== state.leader) return state
      if (state.used[action.seat][action.cupIndex]) return state
      return {
        ...state,
        lead: {
          seat: action.seat,
          cupIndex: action.cupIndex,
          coin: action.coin,
        },
        last: null,
      }
    }
    case "respond": {
      if (state.phase !== "play" || !state.lead) return state
      if (action.seat === state.leader) return state
      if (state.used[action.seat][action.cupIndex]) return state
      const respond = {
        seat: action.seat,
        cupIndex: action.cupIndex,
        coin: action.coin,
      }
      const winner =
        state.lead.coin === respond.coin
          ? null
          : state.lead.coin > respond.coin
            ? state.lead.seat
            : respond.seat
      const scores = [...state.scores]
      if (winner != null) scores[winner] += 1
      const used = state.used.map((row, seat) => {
        const next = [...row]
        if (seat === state.lead.seat) next[state.lead.cupIndex] = true
        if (seat === respond.seat) next[respond.cupIndex] = true
        return next
      })
      const history = [...state.history, { lead: state.lead, respond, winner }]
      const finished =
        scores[0] >= WIN_AT || scores[1] >= WIN_AT || history.length >= ROUNDS
      return {
        ...state,
        scores,
        used,
        history,
        last: { lead: state.lead, respond, winner },
        lead: null,
        leader: finished ? state.leader : 1 - state.leader,
        phase: finished ? "over" : "play",
      }
    }
    default:
      return state
  }
}

export function roundWord(winner, seat) {
  if (winner == null) return "Round tied."
  return winner === seat ? "You win the round." : "You lost the round."
}

export function matchWord(scores, seat) {
  if (scores[0] === scores[1]) return "Tie."
  const winner = scores[0] > scores[1] ? 0 : 1
  return winner === seat ? "You win." : "You lost."
}

export function coinFor(state, seat, cupIndex, mine, myCups) {
  if (mine) return myCups[cupIndex]
  const revealed = state.phase === "over" || state.used?.[seat]?.[cupIndex]
  if (!revealed) return null
  return state.cups?.[seat]?.[cupIndex] ?? null
}
