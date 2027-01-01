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

const requests: WaterfallData = [
  { value: "page", label: "الصفحة", start: 0, duration: 200 },
  { value: "styles", label: "الأنماط", start: 210, duration: 120 },
  { value: "script", label: "البرنامج", start: 215, duration: 420 },
  { value: "image", label: "الصورة", start: 640, duration: 180 },
]

function UiSdkWaterfallRtl() {
  return (
    <div dir="rtl" lang="ar" className="w-full max-w-xl">
      <Waterfall aria-label="طلبات الشبكة" items={requests} locale="ar-EG">
        <WaterfallHeaderRow>
          <WaterfallColumnHeader>الطلب</WaterfallColumnHeader>
          <WaterfallColumnHeader aria-label="الخط الزمني">
            <WaterfallAxis maxTicks={4} />
          </WaterfallColumnHeader>
        </WaterfallHeaderRow>
        {requests.map((request) => (
          <WaterfallRow key={request.value} value={request.value}>
            <WaterfallRowHeader>{request.label}</WaterfallRowHeader>
            <WaterfallBar />
          </WaterfallRow>
        ))}
      </Waterfall>
    </div>
  )
}

export { UiSdkWaterfallRtl }
