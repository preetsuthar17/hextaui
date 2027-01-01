import * as React from "react"
import { cleanup, render } from "@testing-library/react"
import { createAgent } from "@ui-sdk/react/agent"
import { Button } from "@ui-sdk/react/button"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Button as BaseUiButton } from "./button"
import { Rating, RatingItem } from "./ui-sdk-rating"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "./ui-sdk-segmented-control"

let allowed: ((step: { action: string; confirm?: string }) => boolean) | null =
  null

afterEach(() => {
  cleanup()
  allowed = null
})

const agent = createAgent({
  allow: (step) => (allowed ? allowed(step) : !step.confirm),
})

function Page({
  onScore,
  onBuy,
}: {
  onScore?: React.ComponentProps<typeof Rating>["onValueChange"]
  onBuy?: () => void
}) {
  return (
    <>
      <Rating aria-label="Score" defaultValue={3} onValueChange={onScore}>
        <RatingItem />
      </Rating>
      <SegmentedControl aria-label="View" defaultValue="list">
        <SegmentedControlItem value="list">List</SegmentedControlItem>
        <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
      </SegmentedControl>
      <div data-agent-confirm="Charges $20 to your card">
        <Button onClick={onBuy}>Buy credits</Button>
      </div>
    </>
  )
}

describe("UI SDK agent bridge on HextaUI components", () => {
  it("lists each component with its value and actions", () => {
    render(<Page />)
    const score = agent.snapshot().find((entry) => entry.label === "Score")
    expect(score).toMatchObject({
      component: "rating",
      value: "3",
      actions: ["setValue"],
    })
    const view = agent.snapshot().find((entry) => entry.label === "View")
    expect(view).toMatchObject({ value: "list" })
  })

  it("changes a value by label and reports the agent as the source", async () => {
    const onScore = vi.fn()
    render(<Page onScore={onScore} />)
    const result = await agent.act({
      steps: [{ ref: "score", action: "setValue", args: [5] }],
    })
    expect(result.ok).toBe(true)
    expect(onScore.mock.calls[0][0]).toBe(5)
    expect(onScore.mock.calls[0][1].source).toBe("agent")
  })

  it("fails the step when the change callback cancels it", async () => {
    render(
      <Page
        onScore={(_, details) => {
          if (details.source === "agent") {
            details.cancel()
          }
        }}
      />
    )
    const result = await agent.act({
      steps: [{ ref: "Score", action: "setValue", args: [1] }],
    })
    expect(result.ok).toBe(false)
    expect(
      agent.snapshot().find((entry) => entry.label === "Score")
    ).toMatchObject({ value: "3" })
  })

  it("passes the confirm mark to allow and stops when the person says no", async () => {
    const onBuy = vi.fn()
    render(<Page onBuy={onBuy} />)
    const buy = agent.snapshot().find((entry) => entry.label === "Buy credits")
    expect(buy).toMatchObject({ confirm: "Charges $20 to your card" })
    const seen: string[] = []
    allowed = (step) => {
      seen.push(step.confirm ?? "")
      return false
    }
    const result = await agent.act({
      steps: [{ ref: "Buy credits", action: "press" }],
    })
    expect(seen).toEqual(["Charges $20 to your card"])
    expect(result.ok).toBe(false)
    expect(onBuy).not.toHaveBeenCalled()
  })

  it("doesn't see components built on Base UI", () => {
    render(<BaseUiButton>Save draft</BaseUiButton>)
    expect(agent.snapshot().some((entry) => entry.label === "Save draft")).toBe(
      false
    )
  })
})
