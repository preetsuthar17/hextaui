"use client"

import { useEffect, useState } from "react"
import { createAuthClient } from "better-auth/react"

import { withUmami } from "@/lib/umami"
import { readSignedIn, writeSignedIn } from "@/lib/signed-in"
import type { SalePlanId } from "@/lib/pro/pricing"
import { track } from "@/lib/track"
import { readWhatsNewOff, writeWhatsNewOff } from "@/lib/whats-new"

const authClient = createAuthClient()

type Session = typeof authClient.$Infer.Session

const userKey = "hextaui-user"
const proKey = "hextaui-pro"

type CachedUser = { name: string; email: string; image?: string | null }

function readCachedUser(): CachedUser | null {
  try {
    const value = JSON.parse(localStorage.getItem(userKey) ?? "null")
    return value && typeof value.email === "string" ? value : null
  } catch {
    return null
  }
}

function writeCachedUser(user: CachedUser | null) {
  try {
    if (user) localStorage.setItem(userKey, JSON.stringify(user))
    else localStorage.removeItem(userKey)
  } catch {}
}

function readCachedPro() {
  try {
    return localStorage.getItem(proKey) === "1"
  } catch {
    return false
  }
}

function writeCachedPro(pro: boolean) {
  try {
    if (pro) localStorage.setItem(proKey, "1")
    else localStorage.removeItem(proKey)
  } catch {}
}

const signupKey = "hextaui-signup-tracked"
const signupWindow = 1000 * 60 * 15

function identify(user: Session["user"]) {
  withUmami((umami) =>
    umami.identify(user.id, { email: user.email, name: user.name })
  )

  const created = new Date(user.createdAt).getTime()
  if (!(Date.now() - created < signupWindow)) return
  try {
    if (localStorage.getItem(signupKey) === user.id) return
    localStorage.setItem(signupKey, user.id)
  } catch {
    return
  }
  track("Signup completed")
}

let sessionRequest: Promise<Session | null> | undefined
let proRequest: Promise<boolean> | undefined

function loadPro() {
  proRequest ??= fetch("/api/account").then(
    async (response) => {
      if (response.status === 401) {
        writeSignedIn(false)
        writeCachedUser(null)
        writeCachedPro(false)
        return false
      }
      if (!response.ok) return readCachedPro()
      const { pro, whatsNew } = (await response.json()) as {
        pro: boolean
        whatsNew?: boolean
      }
      writeCachedPro(pro)
      writeWhatsNewOff(whatsNew === false)
      return pro
    },
    () => readCachedPro()
  )
  return proRequest
}

function usePro() {
  const [pro, setPro] = useState<boolean | null>(null)

  useEffect(() => {
    let active = true
    if (!readSignedIn()) {
      setPro(false)
      return
    }
    setPro(readCachedPro())
    loadPro().then((next) => {
      if (active) setPro(next)
    })
    return () => {
      active = false
    }
  }, [])

  return pro
}

function useWhatsNewAllowed(due: boolean) {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    if (!due) return
    let active = true
    const ready = readSignedIn() ? loadPro() : Promise.resolve()
    ready.then(
      () => {
        if (active) setAllowed(!readWhatsNewOff())
      },
      () => {}
    )
    return () => {
      active = false
      setAllowed(false)
    }
  }, [due])

  return allowed
}

function loadSession() {
  sessionRequest ??= authClient.getSession().then(
    ({ data }) => {
      writeSignedIn(Boolean(data))
      if (data) identify(data.user)
      writeCachedUser(
        data
          ? {
              name: data.user.name,
              email: data.user.email,
              image: data.user.image,
            }
          : null
      )
      return data ?? null
    },
    () => null
  )
  return sessionRequest
}

function useSession() {
  const [state, setState] = useState<{
    session: Session | null
    pending: boolean
    cachedUser: CachedUser | null
  }>({ session: null, pending: true, cachedUser: null })

  useEffect(() => {
    let active = true
    const signedIn = readSignedIn()
    const cachedUser = signedIn ? readCachedUser() : null
    if (cachedUser) setState((current) => ({ ...current, cachedUser }))
    const request = signedIn ? loadSession() : Promise.resolve(null)
    request.then((session) => {
      if (active) setState({ session, pending: false, cachedUser: null })
    })
    return () => {
      active = false
    }
  }, [])

  return state
}

type SignInProvider = "github" | "google"

function signIn(provider: SignInProvider) {
  track("Sign in started", { provider })
  writeSignedIn(true)
  return authClient.signIn.social({
    provider,
    callbackURL: window.location.pathname,
    errorCallbackURL: "/account",
  })
}

async function startCheckout(plan: SalePlanId = "solo", upi = false) {
  track("Checkout started", { plan, ...(upi && { method: "upi" }) })
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ plan, upi }),
  })
  if (response.status === 401) {
    window.location.assign("/account")
    return
  }
  const { url } = (await response.json()) as { url?: string }
  if (!response.ok || !url) throw new Error("Checkout failed")
  window.location.assign(url)
}

async function signOut() {
  await authClient.signOut()
  writeSignedIn(false)
  writeCachedUser(null)
  writeCachedPro(false)
  sessionRequest = undefined
  proRequest = undefined
  window.location.reload()
}

export {
  authClient,
  signIn,
  signOut,
  startCheckout,
  usePro,
  useSession,
  useWhatsNewAllowed,
  writeCachedPro,
  type CachedUser,
  type Session,
  type SignInProvider,
}
