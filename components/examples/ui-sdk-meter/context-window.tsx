"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"

const limit = 200000

function UiSdkMeterContextWindow() {
  const [tokens, setTokens] = React.useState(38000)
  const share = tokens / limit
  const variant =
    share >= 0.95 ? "destructive" : share >= 0.8 ? "warning" : "default"

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Meter
        value={tokens}
        max={limit}
        variant={variant}
        format={(used) => `${Math.round(used / 1000)}k of 200k`}
        getValueLabel={(used, details) =>
          `${used.toLocaleString("en-US")} of 200,000 tokens, ${details.formatted}`
        }
      >
        <MeterLabel>Context window</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          disabled={tokens >= limit}
          onClick={() => setTokens((used) => Math.min(limit, used + 24000))}
        >
          Attach a file
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setTokens(38000)}>
          Compact
        </Button>
      </div>
    </div>
  )
}

export { UiSdkMeterContextWindow }
