import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/components/ui/ui-sdk-meter"

function UiSdkMeterRtl() {
  return (
    <div dir="rtl" className="w-full max-w-sm">
      <Meter value={65} locale="ar-EG">
        <MeterLabel>مساحة التخزين</MeterLabel>
        <MeterValue />
        <MeterTrack>
          <MeterIndicator />
        </MeterTrack>
      </Meter>
    </div>
  )
}

export { UiSdkMeterRtl }
