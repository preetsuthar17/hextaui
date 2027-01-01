import {
  IconFileText,
  IconFileTypePdf,
  IconPhoto,
  IconTable,
} from "@tabler/icons-react"

import {
  Listbox,
  ListboxItem,
  ListboxItemIcon,
} from "@/components/ui/ui-sdk-listbox"

const files = [
  { value: "brief", name: "Launch brief.md", icon: IconFileText },
  { value: "deck", name: "Investor deck.pdf", icon: IconFileTypePdf },
  { value: "hero", name: "Hero shot.png", icon: IconPhoto },
  { value: "budget", name: "Q1 budget.csv", icon: IconTable },
  { value: "notes", name: "Call notes.md", icon: IconFileText },
]

function UiSdkListboxFileList() {
  return (
    <Listbox
      aria-label="Files to attach"
      multiple
      activation="automatic"
      defaultValue={["deck"]}
      className="max-w-xs"
    >
      {files.map((file) => (
        <ListboxItem key={file.value} value={file.value} label={file.name}>
          <ListboxItemIcon>
            <file.icon />
          </ListboxItemIcon>
          <span className="truncate">{file.name}</span>
        </ListboxItem>
      ))}
    </Listbox>
  )
}

export { UiSdkListboxFileList }
