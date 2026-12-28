"use client"

import * as React from "react"

const reduceQuery = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(reduceQuery)
  media.addEventListener("change", onChange)
  document.addEventListener("visibilitychange", onChange)
  return () => {
    media.removeEventListener("change", onChange)
    document.removeEventListener("visibilitychange", onChange)
  }
}

function useMotionAllowed() {
  return React.useSyncExternalStore(
    subscribe,
    () => !document.hidden && !window.matchMedia(reduceQuery).matches,
    () => false
  )
}

export { useMotionAllowed }
