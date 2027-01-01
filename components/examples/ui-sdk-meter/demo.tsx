"use client"

import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"

function UiSdkMeterDemo() {
  return (
    <Meter
      value={6420}
      max={10000}
      format={(credits) => `${credits.toLocaleString("en-US")} of 10,000`}
      className="max-w-sm"
    >
      <MeterLabel>Monthly credits</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  )
}

export { UiSdkMeterDemo }
