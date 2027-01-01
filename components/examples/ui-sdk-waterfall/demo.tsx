"use client"

import {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  visibleWaterfallRows,
  type WaterfallData,
} from "@/components/ui/ui-sdk-waterfall"

const run: WaterfallData = [
  {
    value: "run",
    label: "agent.run",
    start: 0,
    duration: 4200,
    children: [
      { value: "plan", label: "model.plan", start: 0, duration: 880 },
      {
        value: "search",
        label: "tool.search_docs",
        start: 900,
        duration: 1150,
        children: [
          { value: "embed", label: "embed.query", start: 900, duration: 140 },
          {
            value: "vector",
            label: "vector.search",
            start: 1050,
            duration: 620,
          },
          { value: "rerank", label: "rerank", start: 1680, duration: 370 },
        ],
      },
      { value: "answer", label: "model.answer", start: 2080, duration: 2120 },
    ],
  },
]

const rows = visibleWaterfallRows(run, ["run", "search"])

function seconds(ms: number) {
  return ms < 1000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`
}

function UiSdkWaterfallDemo() {
  return (
    <Waterfall
      aria-label="Agent run"
      items={run}
      defaultExpanded={["run"]}
      format={seconds}
      getBarLabel={(span, { start, duration }) =>
        `${span.label} starts at ${start} and takes ${duration}`
      }
      className="max-w-2xl"
    >
      <WaterfallHeaderRow>
        <WaterfallColumnHeader>Span</WaterfallColumnHeader>
        <WaterfallColumnHeader>Time</WaterfallColumnHeader>
        <WaterfallColumnHeader aria-label="Timeline">
          <WaterfallAxis maxTicks={5} />
          <WaterfallMark time={2600}>First token</WaterfallMark>
        </WaterfallColumnHeader>
      </WaterfallHeaderRow>
      {rows.map(({ item }) => (
        <WaterfallRow key={item.value} value={item.value}>
          <WaterfallRowHeader>
            {item.children && <WaterfallIndicator />}
            <span>{item.label}</span>
          </WaterfallRowHeader>
          <WaterfallCell>{seconds(item.duration)}</WaterfallCell>
          <WaterfallBar />
        </WaterfallRow>
      ))}
    </Waterfall>
  )
}

export { UiSdkWaterfallDemo }
