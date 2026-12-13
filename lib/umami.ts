// Umami analytics (self-hosted). The script and its endpoint are proxied through
// /stats/* (functions/stats) so they load first-party.
type UmamiData = Record<string, string | number>

type Umami = {
  track: (name: string, data?: UmamiData) => unknown
  identify: (id: string, data?: UmamiData) => unknown
}

declare global {
  interface Window {
    umami?: Umami
  }
}

const umamiOrigin = "https://analytics.preetsuthar.me"
const umamiSrc = "/stats/script.js"
const umamiWebsiteId = "bd19f5f6-e87d-4030-96d0-2e1ad9bb2edd"

// Calls made before the script loads wait here and run once it has.
const pending: ((umami: Umami) => void)[] = []

let markLoaded: () => void = () => {}
const loaded = new Promise<void>((resolve) => {
  markLoaded = resolve
})

function umamiSettled() {
  markLoaded()
  const umami = window.umami
  for (const call of pending.splice(0)) {
    try {
      if (umami) call(umami)
    } catch {}
  }
}

function whenUmamiSettled(timeout = 8000) {
  return Promise.race([
    loaded,
    new Promise<void>((resolve) => setTimeout(resolve, timeout)),
  ])
}

function withUmami(call: (umami: Umami) => void) {
  try {
    if (window.umami) call(window.umami)
    else pending.push(call)
  } catch {}
}

function goalName(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
}

export {
  goalName,
  umamiOrigin,
  umamiSettled,
  umamiSrc,
  umamiWebsiteId,
  whenUmamiSettled,
  withUmami,
  type UmamiData,
}
