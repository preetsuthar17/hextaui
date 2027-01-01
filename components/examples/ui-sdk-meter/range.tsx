import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"

function UiSdkMeterRange() {
  return (
    <Meter
      value={720}
      min={300}
      max={850}
      format={{ style: "decimal" }}
      variant="success"
      className="max-w-sm"
    >
      <MeterLabel>Credit score</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  )
}

export { UiSdkMeterRange }
