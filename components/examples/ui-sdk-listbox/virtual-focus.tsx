"use client"

import * as React from "react"

import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

const voices = ["Aria", "Basil", "Cedar", "Dune", "Ember", "Fern"]

function UiSdkListboxVirtualFocus() {
  const [highlighted, setHighlighted] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox
        aria-label="Voice"
        virtualFocus
        activation="manual"
        defaultValue="Cedar"
        onHighlight={setHighlighted}
      >
        {voices.map((voice) => (
          <ListboxItem key={voice} value={voice}>
            {voice}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </Listbox>
      <p className="text-sm text-muted-foreground" aria-hidden="true">
        {highlighted ? `Highlighted: ${highlighted}` : "Tab to the list"}
      </p>
    </div>
  )
}

export { UiSdkListboxVirtualFocus }
