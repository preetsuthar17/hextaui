import { IconBolt, IconBrain, IconScale } from "@tabler/icons-react"

import {
  Listbox,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

const models = [
  {
    value: "fast",
    label: "Fast",
    description: "Quick answers for everyday questions",
    icon: IconBolt,
  },
  {
    value: "balanced",
    label: "Balanced",
    description: "Good at most tasks, at a fair cost",
    icon: IconScale,
  },
  {
    value: "deep",
    label: "Deep thinking",
    description: "Reasons step by step before it answers",
    icon: IconBrain,
  },
]

function UiSdkListboxDemo() {
  return (
    <Listbox aria-label="Model" defaultValue="balanced" className="max-w-xs">
      {models.map((model) => (
        <ListboxItem key={model.value} value={model.value} label={model.label}>
          <ListboxItemIcon>
            <model.icon />
          </ListboxItemIcon>
          <span className="flex min-w-0 flex-col">
            <span className="font-medium">{model.label}</span>
            <span className="text-xs text-muted-foreground">
              {model.description}
            </span>
          </span>
          <ListboxItemIndicator />
        </ListboxItem>
      ))}
    </Listbox>
  )
}

export { UiSdkListboxDemo }
