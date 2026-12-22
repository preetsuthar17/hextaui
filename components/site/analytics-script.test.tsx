import { cleanup, render } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import { AnalyticsScript } from "@/components/site/analytics-script"

vi.mock("next/script", () => ({ default: () => null }))

afterEach(() => {
  cleanup()
  delete window.umami
})

it("reports the first real input once and ignores scrolling", () => {
  const track = vi.fn()
  window.umami = { track, identify: vi.fn() }
  render(<AnalyticsScript />)

  window.dispatchEvent(new Event("scroll"))
  expect(track).not.toHaveBeenCalled()

  for (const name of ["keydown", "wheel", "pointerdown", "touchmove"]) {
    window.dispatchEvent(new Event(name))
  }
  expect(track.mock.calls).toEqual([["engaged"]])
})
