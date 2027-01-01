import * as React from "react"
import { cleanup, render } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, describe, expect, it } from "vitest"

import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "./ui-sdk-meter"

afterEach(cleanup)

function Storage(props: React.ComponentProps<typeof Meter>) {
  return (
    <Meter {...props}>
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  )
}

describe("UI SDK Meter", () => {
  it("is a meter named by its label that reads its value", () => {
    const { getByRole, container } = render(<Storage value={68} />)
    const meter = getByRole("meter", { name: "Storage used" })
    expect(meter.getAttribute("aria-valuenow")).toBe("68")
    expect(
      container.querySelector("[data-slot=meter-value]")!.textContent
    ).toBe("68%")
  })

  it("fills the indicator to the value's share of the range", () => {
    const { container } = render(<Storage value={720} min={300} max={850} />)
    const indicator = container.querySelector<HTMLElement>(
      "[data-slot=meter-indicator]"
    )!
    expect(parseFloat(indicator.style.width)).toBeCloseTo(76.36, 1)
  })

  it("clamps the fill when the value is past the maximum", () => {
    const { container, getByRole } = render(<Storage value={140} />)
    const indicator = container.querySelector<HTMLElement>(
      "[data-slot=meter-indicator]"
    )!
    expect(indicator.style.width).toBe("100%")
    expect(getByRole("meter").getAttribute("aria-valuenow")).toBe("100")
  })

  it("sets size and variant attributes for styling", () => {
    const { getByRole } = render(
      <Storage value={90} size="lg" variant="destructive" />
    )
    const meter = getByRole("meter")
    expect(meter.getAttribute("data-size")).toBe("lg")
    expect(meter.getAttribute("data-variant")).toBe("destructive")
  })

  it("passes state to a className function", () => {
    const { getByRole } = render(
      <Storage
        value={85}
        className={(state) => (state.percent >= 80 ? "is-high" : undefined)}
      />
    )
    expect(getByRole("meter").className).toContain("is-high")
  })

  it("renders the value and fill on the server", () => {
    const html = renderToString(<Storage value={40} />)
    expect(html).toContain('role="meter"')
    expect(html).toContain("--meter-value:40%")
    expect(html).toContain("width:40%")
  })
})
