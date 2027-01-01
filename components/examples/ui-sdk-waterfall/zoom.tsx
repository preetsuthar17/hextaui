"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallRow,
  WaterfallRowHeader,
  type WaterfallData,
} from "@/components/ui/ui-sdk-waterfall"

const steps: WaterfallData = [
  { value: "install", label: "install", start: 0, duration: 18000 },
  { value: "lint", label: "lint", start: 18000, duration: 9000 },
  { value: "test", label: "test", start: 18000, duration: 41000 },
  { value: "build", label: "build", start: 27000, duration: 52000 },
  { value: "deploy", label: "deploy", start: 79000, duration: 11000 },
]

const full: [number, number] = [0, 90000]

const seconds = {
  style: "unit",
  unit: "second",
  unitDisplay: "narrow",
  maximumFractionDigits: 0,
} as const

function UiSdkWaterfallZoom() {
  const [range, setRange] = React.useState<[number, number]>(full)
  const span = range[1] - range[0]

  const zoom = (factor: number) => {
    const middle = (range[0] + range[1]) / 2
    const next = Math.min(full[1], Math.max(5000, span * factor))
    const start = Math.max(0, Math.min(full[1] - next, middle - next / 2))
    setRange([start, start + next])
  }

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => zoom(0.5)}>
          Zoom in
        </Button>
        <Button variant="outline" size="sm" onClick={() => zoom(2)}>
          Zoom out
        </Button>
        <Button
          variant="ghost"
          size="sm"
          disabled={span === full[1]}
          onClick={() => setRange(full)}
        >
          Reset
        </Button>
      </div>
      <Waterfall
        aria-label="CI pipeline"
        items={steps}
        range={range}
        format={(ms) =>
          new Intl.NumberFormat("en-US", seconds).format(ms / 1000)
        }
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Step</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis maxTicks={6} />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {steps.map((step) => (
          <WaterfallRow key={step.value} value={step.value}>
            <WaterfallRowHeader>{step.label}</WaterfallRowHeader>
            <WaterfallBar />
          </WaterfallRow>
        ))}
      </Waterfall>
    </div>
  )
}

export { UiSdkWaterfallZoom }
