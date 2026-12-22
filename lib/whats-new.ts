import type { ChangelogEntry } from "@/lib/changelog"

type WhatsNewItem = {
  id: string
  title: string
  body: string
  points: string[]
}

const seenKey = "hextaui-whats-new-seen"
const offKey = "hextaui-whats-new-off"

const quietPaths = [
  "/account",
  "/changelog",
  "/legal",
  "/pricing",
  "/unsubscribe",
]

function pickWhatsNew(entries: ChangelogEntry[]): WhatsNewItem | null {
  const entry = entries
    .filter(({ highlights }) => highlights?.length)
    .reduce<ChangelogEntry | null>(
      (newest, next) => (newest && newest.date >= next.date ? newest : next),
      null
    )
  if (!entry?.highlights) return null
  return {
    id: entry.date,
    title: entry.title,
    body: entry.body[0] ?? "",
    points: entry.highlights,
  }
}

function allowsWhatsNew(pathname: string) {
  return !quietPaths.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  )
}

const listeners = new Set<() => void>()
let closedHere: string | null = null

function readWhatsNewSeen() {
  if (closedHere) return closedHere
  try {
    return localStorage.getItem(seenKey)
  } catch {
    return null
  }
}

function markWhatsNewSeen(id: string) {
  closedHere = id
  try {
    localStorage.setItem(seenKey, id)
  } catch {}
  listeners.forEach((listener) => listener())
}

function onStorage(event: StorageEvent) {
  if (event.key === seenKey) listeners.forEach((listener) => listener())
}

function subscribeWhatsNewSeen(listener: () => void) {
  listeners.add(listener)
  if (listeners.size === 1) window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) window.removeEventListener("storage", onStorage)
  }
}

function readWhatsNewOff() {
  try {
    return localStorage.getItem(offKey) === "1"
  } catch {
    return false
  }
}

function writeWhatsNewOff(off: boolean) {
  try {
    if (off) localStorage.setItem(offKey, "1")
    else localStorage.removeItem(offKey)
  } catch {}
}

export {
  allowsWhatsNew,
  markWhatsNewSeen,
  offKey,
  pickWhatsNew,
  readWhatsNewOff,
  readWhatsNewSeen,
  seenKey,
  subscribeWhatsNewSeen,
  writeWhatsNewOff,
  type WhatsNewItem,
}
