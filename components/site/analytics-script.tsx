"use client"

import * as React from "react"
import Script from "next/script"

import { umamiSettled, umamiSrc, umamiWebsiteId, withUmami } from "@/lib/umami"

const noop = () => () => {}

// Umami doesn't track outbound links on its own; Minilytics did, so keep that.
function trackOutbound(event: MouseEvent) {
  const link = (event.target as Element | null)?.closest?.("a[href]")
  if (!(link instanceof HTMLAnchorElement)) return
  let url: URL
  try {
    url = new URL(link.href)
  } catch {
    return
  }
  if (!/^https?:$/.test(url.protocol) || url.host === window.location.host) {
    return
  }
  withUmami((umami) => umami.track("outbound", { url: url.href }))
}

const engagedEvents = ["pointerdown", "keydown", "wheel", "touchmove"]

function trackFirstInput() {
  const controller = new AbortController()
  const onInput = () => {
    controller.abort()
    withUmami((umami) => umami.track("engaged"))
  }
  for (const name of engagedEvents) {
    window.addEventListener(name, onInput, {
      capture: true,
      passive: true,
      signal: controller.signal,
    })
  }
  return () => controller.abort()
}

function AnalyticsScript() {
  const topLevel = React.useSyncExternalStore(
    noop,
    () => window.self === window.top,
    () => false
  )

  React.useEffect(() => {
    if (!topLevel) return
    document.addEventListener("click", trackOutbound, true)
    return () => document.removeEventListener("click", trackOutbound, true)
  }, [topLevel])

  React.useEffect(() => {
    if (topLevel) return trackFirstInput()
  }, [topLevel])

  return topLevel ? (
    <>
      <Script
        defer
        data-website-id={umamiWebsiteId}
        data-domains="hextaui.com"
        data-performance="true"
        data-errors="true"
        data-exclude-hash="true"
        src={umamiSrc}
        strategy="afterInteractive"
        onLoad={umamiSettled}
        onError={umamiSettled}
      />
      <Script
        src="https://assets.onedollarstats.com/stonks.js"
        strategy="lazyOnload"
      />
    </>
  ) : null
}

export { AnalyticsScript }
