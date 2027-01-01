import * as React from "react"
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { createAgent } from "@ui-sdk/react/agent"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  Waterfall,
  WaterfallAxis,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallTick,
  createWaterfallController,
  type WaterfallData,
} from "./ui-sdk-waterfall"

afterEach(cleanup)

const trace: WaterfallData = [
  {
    value: "run",
    label: "agent.run",
    start: 0,
    duration: 1000,
    children: [
      { value: "plan", label: "model.plan", start: 0, duration: 250 },
      { value: "search", label: "tool.search", start: 250, duration: 500 },
    ],
  },
]

function rows(container: HTMLElement) {
  return [
    ...container.querySelectorAll<HTMLElement>('[data-slot="waterfall-row"]'),
  ]
}

describe("UI SDK Waterfall", () => {
  it("renders a named treegrid with collapsed spans by default", () => {
    const { getByRole, container } = render(
      <Waterfall aria-label="Trace" items={trace} />
    )
    expect(getByRole("treegrid", { name: "Trace" })).toBeTruthy()
    const [run, plan, search] = rows(container)
    expect(run.getAttribute("aria-expanded")).toBe("false")
    expect(plan.hidden).toBe(true)
    expect(search.hidden).toBe(true)
    expect(
      run.querySelector('[data-slot="waterfall-indicator"]')
    ).not.toBeNull()
    expect(plan.querySelector('[data-slot="waterfall-indicator"]')).toBeNull()
  })

  it("places each bar as a share of the range and labels it", () => {
    const { container } = render(
      <Waterfall aria-label="Trace" items={trace} defaultExpanded={["run"]} />
    )
    const search = rows(container)[2]
    expect(search.style.getPropertyValue("--waterfall-start")).toBe("25%")
    expect(search.style.getPropertyValue("--waterfall-size")).toBe("50%")
    const bar = search.querySelector('[data-slot="waterfall-bar"]')!
    expect(bar.getAttribute("role")).toBe("gridcell")
    expect(bar.getAttribute("aria-label")).toMatch(/250.*500/)
  })

  it("expands from the indicator without selecting, and selects on a row press", () => {
    const onValueChange = vi.fn()
    const onExpandedChange = vi.fn()
    const { container } = render(
      <Waterfall
        aria-label="Trace"
        items={trace}
        onValueChange={onValueChange}
        onExpandedChange={onExpandedChange}
      />
    )
    fireEvent.click(
      container.querySelector('[data-slot="waterfall-indicator"]')!
    )
    expect(onExpandedChange.mock.calls.at(-1)?.[0]).toEqual(["run"])
    expect(onValueChange).not.toHaveBeenCalled()
    expect(rows(container)[1].hidden).toBe(false)
    fireEvent.click(
      rows(container)[2].querySelector('[data-slot="waterfall-bar"]')!
    )
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("search")
    expect(rows(container)[2].getAttribute("aria-selected")).toBe("true")
  })

  it("expands and collapses everything from a controller", () => {
    const controller = createWaterfallController()
    const { container } = render(
      <Waterfall aria-label="Trace" items={trace} controller={controller} />
    )
    act(() => {
      controller.expandAll()
    })
    expect(rows(container).every((row) => !row.hidden)).toBe(true)
    act(() => {
      controller.collapseAll()
    })
    expect(controller.getExpanded()).toEqual([])
  })

  it("lets an agent read the spans and expand one", async () => {
    const agent = createAgent({ allow: () => true })
    const onExpandedChange = vi.fn()
    render(
      <Waterfall
        aria-label="Trace"
        items={trace}
        onExpandedChange={onExpandedChange}
      />
    )
    const waterfall = agent.snapshot().find((entry) => entry.label === "Trace")
    expect(waterfall?.actions).toEqual([
      "setValue",
      "setExpanded",
      "expand",
      "collapse",
      "expandAll",
      "collapseAll",
    ])
    await act(async () => {
      await agent.act({
        steps: [{ ref: waterfall!.ref, action: "expand", args: ["run"] }],
      })
    })
    expect(onExpandedChange.mock.calls.at(-1)?.[0]).toEqual(["run"])
    expect(onExpandedChange.mock.calls.at(-1)?.[1].source).toBe("agent")
  })

  it("hides a tick whose time is outside the range, which upstream leaves unmarked", () => {
    const { container } = render(
      <Waterfall aria-label="Trace" items={trace}>
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Span</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis>
              <WaterfallTick time={500}>0.5 s</WaterfallTick>
              <WaterfallTick time={5000}>5 s</WaterfallTick>
            </WaterfallAxis>
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
      </Waterfall>
    )
    const [inside, outside] = container.querySelectorAll<HTMLElement>(
      '[data-slot="waterfall-tick"]'
    )
    expect(inside.classList.contains("hidden")).toBe(false)
    expect(outside.classList.contains("hidden")).toBe(true)
  })

  it("renders rows and bar positions on the server", () => {
    const html = renderToString(
      <Waterfall aria-label="Trace" items={trace} defaultExpanded={["run"]} />
    )
    expect(html).toContain('role="treegrid"')
    expect(html).toContain("--waterfall-start:25%")
    expect(html).toContain("tool.search")
  })
})
