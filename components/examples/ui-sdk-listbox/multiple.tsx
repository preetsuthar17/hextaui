"use client"

import * as React from "react"

import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

const topics = [
  { value: "comments", label: "Comments" },
  { value: "mentions", label: "Mentions" },
  { value: "reactions", label: "Reactions" },
  { value: "sign-ins", label: "New sign-ins" },
  { value: "billing", label: "Billing" },
]

function UiSdkListboxMultiple() {
  const [value, setValue] = React.useState<string[]>(["mentions"])

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <span id="listbox-topics" className="text-sm font-medium">
        Email me about
      </span>
      <Listbox
        aria-labelledby="listbox-topics"
        multiple
        value={value}
        onValueChange={setValue}
      >
        {topics.map((topic) => (
          <ListboxItem key={topic.value} value={topic.value}>
            {topic.label}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </Listbox>
      <p className="text-sm text-muted-foreground">
        {value.length === 0
          ? "Nothing selected. Hold Shift to select a range."
          : `${value.length} selected. Hold Shift to select a range.`}
      </p>
    </div>
  )
}

export { UiSdkListboxMultiple }
