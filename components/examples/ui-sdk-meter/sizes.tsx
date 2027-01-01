import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"

const sizes = [
  { size: "sm", value: 30 },
  { size: "default", value: 55 },
  { size: "lg", value: 80 },
] as const

function UiSdkMeterSizes() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      {sizes.map(({ size, value }) => (
        <Meter key={size} size={size} value={value}>
          <MeterLabel>{size}</MeterLabel>
          <MeterValue />
          <MeterTrack>
            <MeterIndicator />
          </MeterTrack>
        </Meter>
      ))}
    </div>
  )
}

export { UiSdkMeterSizes }
