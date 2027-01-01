"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallRow,
  WaterfallRowHeader,
  createWaterfallController,
  visibleWaterfallRows,
  type WaterfallData,
  type WaterfallDataItem,
} from "@/components/ui/ui-sdk-waterfall"

const trace: WaterfallData = [
  {
    value: "checkout",
    label: "POST /checkout",
    start: 0,
    duration: 920,
    children: [
      { value: "auth", label: "auth.verify", start: 12, duration: 64 },
      {
        value: "cart",
        label: "cart.load",
        start: 80,
        duration: 310,
        children: [
          {
            value: "cart-db",
            label: "db.query carts",
            start: 96,
            duration: 140,
          },
          {
            value: "prices",
            label: "pricing.quote",
            start: 240,
            duration: 136,
          },
        ],
      },
      {
        value: "payment",
        label: "payments.charge",
        start: 400,
        duration: 470,
        children: [
          { value: "fraud", label: "fraud.score", start: 410, duration: 120 },
          {
            value: "gateway",
            label: "gateway.capture",
            start: 540,
            duration: 310,
          },
        ],
      },
      { value: "email", label: "email.enqueue", start: 880, duration: 30 },
    ],
  },
]

const milliseconds = {
  style: "unit",
  unit: "millisecond",
  unitDisplay: "narrow",
} as const

function find(
  spans: WaterfallData,
  value: string
): WaterfallDataItem | undefined {
  for (const span of spans) {
    if (span.value === value) return span
    const inside = span.children && find(span.children, value)
    if (inside) return inside
  }
}

function UiSdkWaterfallNested() {
  const [spans] = React.useState(() => createWaterfallController())
  const [expanded, setExpanded] = React.useState(["checkout"])
  const [value, setValue] = React.useState<string | null>("payment")
  const rows = visibleWaterfallRows(trace, expanded)
  const selected = value ? find(trace, value) : undefined

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => spans.expandAll()}>
          Expand all
        </Button>
        <Button variant="outline" size="sm" onClick={() => spans.collapseAll()}>
          Collapse all
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => spans.reveal("gateway")}
        >
          Reveal gateway.capture
        </Button>
      </div>
      <Waterfall
        aria-label="Checkout trace"
        items={trace}
        controller={spans}
        expanded={expanded}
        onExpandedChange={setExpanded}
        value={value}
        onValueChange={setValue}
        format={milliseconds}
      >
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>Span</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="Timeline">
            <WaterfallAxis />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {rows.map(({ item }) => (
          <WaterfallRow key={item.value} value={item.value}>
            <WaterfallRowHeader>
              {item.children && <WaterfallIndicator />}
              <span>{item.label}</span>
            </WaterfallRowHeader>
            <WaterfallBar />
          </WaterfallRow>
        ))}
      </Waterfall>
      <p className="text-sm text-muted-foreground" role="status">
        {selected
          ? `${selected.label}: starts at ${selected.start} ms, takes ${selected.duration} ms`
          : "Press a span to see its details."}
      </p>
    </div>
  )
}

export { UiSdkWaterfallNested }
