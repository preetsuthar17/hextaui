import { cleanup, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { SaleBanner } from "@/components/site/sale-banner"
import { CheckoutButton } from "@/components/site/pricing-checkout"

function visitFrom(timeZone: string, now: string) {
  vi.setSystemTime(new Date(now))
  vi.spyOn(Intl.DateTimeFormat.prototype, "resolvedOptions").mockReturnValue({
    timeZone,
  } as Intl.ResolvedDateTimeFormatOptions)
  render(
    <>
      <SaleBanner />
      <CheckoutButton plan="solo" />
    </>
  )
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-01-01T00:00:00Z") })
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("India price", () => {
  it.each(["Asia/Kolkata", "Asia/Calcutta"])(
    "shows in %s until the last second",
    (timeZone) => {
      visitFrom(timeZone, "2027-01-28T18:29:59Z")
      expect(screen.getByText(/Solo ₹2,999, Team ₹14,999/)).toBeTruthy()
      expect(
        screen.getByRole("button", { name: "Get Solo for ₹2,999" })
      ).toBeTruthy()
    }
  )

  it("is gone at the deadline", () => {
    visitFrom("Asia/Kolkata", "2027-01-28T18:30:00Z")
    expect(screen.queryByText(/₹/)).toBeNull()
    expect(
      screen.getByRole("button", { name: "Get Solo for $49" })
    ).toBeTruthy()
  })

  it("holds the banner's space before React runs, only in India", () => {
    const html = renderToString(<SaleBanner />)
    const script = html.match(/<script[^>]*>(.*?)<\/script>/)![1]
    const root = document.documentElement
    const run = (timeZone: string, now: string) => {
      delete root.dataset.indiaVisitor
      vi.setSystemTime(new Date(now))
      vi.spyOn(
        Intl.DateTimeFormat.prototype,
        "resolvedOptions"
      ).mockReturnValue({ timeZone } as Intl.ResolvedDateTimeFormatOptions)
      new Function(script)()
      return root.dataset.indiaVisitor
    }

    expect(html).toContain("in-data-india-visitor:block")
    expect(run("Asia/Kolkata", "2027-01-10T00:00:00Z")).toBe("")
    expect(run("America/New_York", "2027-01-10T00:00:00Z")).toBeUndefined()
    expect(run("Asia/Kolkata", "2027-01-28T18:30:00Z")).toBeUndefined()
  })

  it("stays hidden outside India", () => {
    visitFrom("America/New_York", "2027-01-10T00:00:00Z")
    expect(screen.queryByText(/₹/)).toBeNull()
  })
})
