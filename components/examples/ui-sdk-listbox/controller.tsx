"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
  createListboxController,
} from "@/components/ui/ui-sdk-listbox"

const labels = ["Bug", "Feature", "Docs", "Design", "Security"]

function UiSdkListboxController() {
  const [listbox] = React.useState(() =>
    createListboxController<string, true>()
  )

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={() => listbox.selectAll()}>
          Select all
        </Button>
        <Button variant="outline" size="sm" onClick={() => listbox.clear()}>
          Clear
        </Button>
        <Button variant="ghost" size="sm" onClick={() => listbox.focus()}>
          Focus list
        </Button>
      </div>
      <Listbox
        aria-label="Labels"
        multiple
        defaultValue={["Bug"]}
        controller={listbox}
      >
        {labels.map((label) => (
          <ListboxItem key={label} value={label}>
            {label}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </Listbox>
    </div>
  )
}

export { UiSdkListboxController }
