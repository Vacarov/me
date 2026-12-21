import Peer from "peerjs"

const PREFIX = "setshow-"
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

export function makeTableCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(5))
  return Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("")
}

export function tableUrl(code) {
  return new URL(
    `games/set-show-bet?table=${code}`,
    `${window.location.origin}${import.meta.env.BASE_URL}`,
  ).href
}

export function hostKey(code) {
  return `set-show-host:${code}`
}

export function saveKey(code) {
  return `set-show-state:${code}`
}

export function openTable({ code, asHost, onMessage, onPeerChange, onError }) {
  const peer = new Peer(asHost ? `${PREFIX}${code}` : undefined)
  let conn = null
  let retryTimer = 0
  let destroyed = false

  function status(next) {
    if (!destroyed) onPeerChange(next)
  }

  function send(data) {
    if (conn?.open) {
      conn.send(data)
      return true
    }
    return false
  }

  function drop(connection) {
    if (conn === connection) conn = null
    connection.close()
  }

  function attach(connection) {
    if (destroyed) {
      connection.close()
      return
    }
    if (conn && conn !== connection) {
      if (connection.open) connection.send({ type: "full" })
      connection.close()
      return
    }

    conn = connection

    const ready = () => {
      if (destroyed || conn !== connection) return
      status({ connected: true })
    }

    connection.on("data", (data) => {
      if (destroyed) return
      if (data?.type === "full") {
        onError(new Error("This table already has two players."))
        drop(connection)
        return
      }
      onMessage(data)
    })
    connection.on("close", () => {
      if (conn === connection) conn = null
      if (!destroyed) status({ connected: false, waiting: asHost })
    })
    connection.on("error", (error) => {
      if (!destroyed) onError(error)
    })

    if (connection.open) ready()
    else connection.on("open", ready)
  }

  function join() {
    if (destroyed || asHost || conn?.open) return
    if (conn) drop(conn)
    const connection = peer.connect(`${PREFIX}${code}`, { reliable: true })
    attach(connection)
  }

  peer.on("open", () => {
    if (destroyed) return
    if (asHost) status({ connected: false, waiting: true })
    else join()
  })

  peer.on("connection", (connection) => {
    if (!asHost) {
      connection.close()
      return
    }
    attach(connection)
  })

  peer.on("error", (error) => {
    if (destroyed) return
    if (!asHost && error?.type === "peer-unavailable") {
      window.clearTimeout(retryTimer)
      retryTimer = window.setTimeout(join, 1600)
      status({ connected: false, waiting: false })
      return
    }
    onError(error)
  })

  peer.on("disconnected", () => {
    if (!destroyed) peer.reconnect()
  })

  return {
    send,
    destroy() {
      destroyed = true
      window.clearTimeout(retryTimer)
      conn?.close()
      peer.destroy()
    },
  }
}
