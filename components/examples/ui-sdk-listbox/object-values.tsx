"use client"

import * as React from "react"

import {
  Listbox,
  ListboxItem,
  ListboxItemIndicator,
} from "@/components/ui/ui-sdk-listbox"

type Plan = { id: string; name: string; seats: number; price: number }

const plans: Plan[] = [
  { id: "solo", name: "Solo", seats: 1, price: 49 },
  { id: "team", name: "Team", seats: 10, price: 149 },
  { id: "business", name: "Business", seats: 50, price: 499 },
]

function UiSdkListboxObjectValues() {
  const [plan, setPlan] = React.useState<Plan | null>({ ...plans[1] })

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox<Plan>
        aria-label="Plan"
        value={plan}
        onValueChange={setPlan}
        itemToValue={(item) => item.id}
        isItemEqualToValue={(item, value) => item.id === value.id}
        deselectable
      >
        {plans.map((item) => (
          <ListboxItem<Plan> key={item.id} value={item} label={item.name}>
            <span className="flex-1">{item.name}</span>
            <span className="text-muted-foreground tabular-nums">
              {`$${item.price}`}
            </span>
            <ListboxItemIndicator className="ms-0" />
          </ListboxItem>
        ))}
      </Listbox>
      <p className="text-sm text-muted-foreground">
        {plan
          ? `${plan.name}: ${plan.seats} ${plan.seats === 1 ? "seat" : "seats"}`
          : "No plan chosen. Press the selected plan to clear it."}
      </p>
    </div>
  )
}

export { UiSdkListboxObjectValues }
