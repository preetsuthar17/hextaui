import { Waterfall, type WaterfallData } from "@/components/ui/ui-sdk-waterfall"

const jobs: WaterfallData = [
  {
    value: "import",
    label: "import.csv",
    start: 0,
    duration: 1200,
    children: [
      { value: "parse", label: "parse", start: 0, duration: 300 },
      { value: "validate", label: "validate", start: 300, duration: 450 },
      { value: "write", label: "write rows", start: 750, duration: 450 },
    ],
  },
  { value: "notify", label: "notify.email", start: 1200, duration: 200 },
]

function UiSdkWaterfallSimple() {
  return (
    <Waterfall
      aria-label="Import job"
      items={jobs}
      defaultExpanded={["import"]}
      className="max-w-xl"
    />
  )
}

export { UiSdkWaterfallSimple }
