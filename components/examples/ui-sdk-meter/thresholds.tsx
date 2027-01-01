import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"

const quotas = [
  { label: "Image generations", value: 42 },
  { label: "Voice minutes", value: 84 },
  { label: "API requests", value: 97 },
]

function variantFor(value: number) {
  if (value >= 95) return "destructive"
  if (value >= 80) return "warning"
  return "default"
}

function UiSdkMeterThresholds() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      {quotas.map((quota) => (
        <Meter
          key={quota.label}
          value={quota.value}
          variant={variantFor(quota.value)}
        >
          <MeterLabel>{quota.label}</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      ))}
    </div>
  )
}

export { UiSdkMeterThresholds }
