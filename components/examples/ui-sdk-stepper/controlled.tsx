"use client"

import * as React from "react"

import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  type StepperValueChangeReason,
} from "@/components/ui/ui-sdk-stepper"

const steps = [
  { value: "draft", title: "Draft" },
  { value: "review", title: "Review" },
  { value: "publish", title: "Publish" },
] as const

type Step = (typeof steps)[number]["value"]

function UiSdkStepperControlled() {
  const [value, setValue] = React.useState<Step | null>("review")
  const [reason, setReason] = React.useState<StepperValueChangeReason | null>(
    null
  )

  return (
    <Stepper<Step>
      aria-label="Publishing"
      value={value}
      onValueChange={(next, details) => {
        setValue(next)
        setReason(details.reason)
      }}
      className="w-full max-w-md"
    >
      <StepperList>
        {steps.map((step, index) => (
          <StepperItem key={step.value} value={step.value}>
            <StepperTrigger>
              <StepperIndicator>{index + 1}</StepperIndicator>
            </StepperTrigger>
            <StepperTitle>{step.title}</StepperTitle>
            {index < steps.length - 1 && <StepperSeparator />}
          </StepperItem>
        ))}
      </StepperList>
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground tabular-nums">
          {`value: ${value ?? "null"}`}
          {reason && ` · ${reason}`}
        </p>
        <div className="flex gap-2">
          <StepperPrevious size="sm">Back</StepperPrevious>
          <StepperNext size="sm">Next</StepperNext>
        </div>
      </div>
    </Stepper>
  )
}

export { UiSdkStepperControlled }
