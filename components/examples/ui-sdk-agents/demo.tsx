"use client"

import * as React from "react"
import { createAgent } from "@ui-sdk/react/agent"
import { Button as AgentButton } from "@ui-sdk/react/button"

import { Button, buttonVariants } from "@/components/ui/button"
import { Rating, RatingItem } from "@/components/ui/ui-sdk-rating"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/ui-sdk-segmented-control"

type Ask = { text: string; answer: (yes: boolean) => void }

let ask: ((text: string) => Promise<boolean>) | null = null

const agent = createAgent({
  allow: (step) => (step.confirm && ask ? ask(step.confirm) : !step.confirm),
})

const runs = [
  { label: "Snapshot", run: () => Promise.resolve(agent.snapshot()) },
  {
    label: "Set the score to 5",
    run: () =>
      agent.act({ steps: [{ ref: "Score", action: "setValue", args: [5] }] }),
  },
  {
    label: "Switch the view to Grid",
    run: () =>
      agent.act({
        steps: [{ ref: "View", action: "setValue", args: ["Grid"] }],
      }),
  },
  {
    label: "Press Buy credits",
    run: () => agent.act({ steps: [{ ref: "Buy credits", action: "press" }] }),
  },
]

function UiSdkAgentsDemo() {
  const [result, setResult] = React.useState("")
  const [pending, setPending] = React.useState<Ask | null>(null)
  const [credits, setCredits] = React.useState(0)

  React.useEffect(() => {
    ask = (text) =>
      new Promise((resolve) =>
        setPending({
          text,
          answer: (yes) => {
            setPending(null)
            resolve(yes)
          },
        })
      )
    return () => {
      ask = null
    }
  }, [])

  return (
    <div className="flex w-full max-w-xl flex-col gap-5">
      <div className="flex flex-wrap items-center gap-4">
        <Rating aria-label="Score" defaultValue={3}>
          <RatingItem />
        </Rating>
        <SegmentedControl aria-label="View" defaultValue="list">
          <SegmentedControlItem value="list">List</SegmentedControlItem>
          <SegmentedControlItem value="grid">Grid</SegmentedControlItem>
        </SegmentedControl>
        <AgentButton
          data-agent-confirm="Adds 1,000 credits for $20"
          className={buttonVariants({ size: "sm" })}
          onClick={() => setCredits((value) => value + 1000)}
        >
          Buy credits
        </AgentButton>
        <span className="text-sm text-muted-foreground tabular-nums">
          {credits.toLocaleString("en-US")} credits
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {runs.map((item) => (
          <Button
            key={item.label}
            variant="outline"
            size="sm"
            disabled={pending !== null}
            onClick={async () =>
              setResult(JSON.stringify(await item.run(), null, 2))
            }
          >
            {item.label}
          </Button>
        ))}
      </div>
      {pending && (
        <div
          role="alertdialog"
          aria-label="The agent needs your answer"
          className="flex flex-wrap items-center gap-3 rounded-lg bg-muted p-3 text-sm"
        >
          <span className="flex-1">The agent wants to: {pending.text}</span>
          <Button size="sm" onClick={() => pending.answer(true)}>
            Allow
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => pending.answer(false)}
          >
            Deny
          </Button>
        </div>
      )}
      <pre
        aria-label="Result"
        aria-live="polite"
        className="max-h-72 min-h-24 overflow-auto rounded-lg bg-muted p-3 font-mono text-xs"
      >
        {result || "Run a call to see what the agent gets back."}
      </pre>
    </div>
  )
}

export { UiSdkAgentsDemo }
