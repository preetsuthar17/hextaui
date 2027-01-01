"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

const regions = [
  { value: "iad", label: "Washington, D.C." },
  { value: "fra", label: "Frankfurt" },
  { value: "bom", label: "Mumbai" },
  { value: "nrt", label: "Tokyo" },
]

function UiSdkListboxForm() {
  const [submitted, setSubmitted] = React.useState<string[] | null>(null)

  return (
    <form
      className="flex w-full max-w-xs flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(
          new FormData(event.currentTarget).getAll("region").map(String)
        )
      }}
      onReset={() => setSubmitted(null)}
    >
      <span id="listbox-regions" className="text-sm font-medium">
        Deploy to
      </span>
      <Listbox
        aria-labelledby="listbox-regions"
        name="region"
        multiple
        required
        defaultValue={["fra"]}
      >
        {regions.map((region) => (
          <ListboxItem key={region.value} value={region.value}>
            {region.label}
            <ListboxItemIndicator />
          </ListboxItem>
        ))}
      </Listbox>
      <div className="flex gap-2">
        <Button type="submit">Deploy</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
      <p className="min-h-5 text-sm text-muted-foreground" role="status">
        {submitted && `region=${submitted.join(", region=")}`}
      </p>
    </form>
  )
}

export { UiSdkListboxForm }
