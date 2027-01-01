import { Listbox, ListboxItem } from "@/components/ui/ui-sdk-listbox"

const ratios = ["1:1", "4:3", "3:2", "16:9", "21:9"]

function UiSdkListboxHorizontal() {
  return (
    <Listbox
      aria-label="Aspect ratio"
      orientation="horizontal"
      loop={false}
      defaultValue="16:9"
      className="w-fit max-w-full"
    >
      {ratios.map((ratio) => (
        <ListboxItem key={ratio} value={ratio}>
          <span className="tabular-nums">{ratio}</span>
        </ListboxItem>
      ))}
    </Listbox>
  )
}

export { UiSdkListboxHorizontal }
