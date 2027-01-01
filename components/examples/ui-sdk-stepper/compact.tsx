import type * as React from "react"

import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/ui-sdk-stepper"

const steps = [
  { value: "plan", title: "Plan", description: "Pick a plan" },
  { value: "team", title: "Team", description: "Invite people" },
  { value: "pay", title: "Payment", description: "Add a card" },
  { value: "done", title: "Done", description: "Start building" },
]

function UiSdkStepperCompact() {
  return (
    <div className="flex w-full flex-col gap-8">
      {[42, 28, 20].map((width) => (
        <Stepper
          key={width}
          aria-label="Upgrade"
          defaultValue="team"
          className="w-full max-w-(--width)"
          style={{ "--width": `${width}rem` } as React.CSSProperties}
        >
          <StepperList>
            {steps.map((step, index) => (
              <StepperItem key={step.value} value={step.value}>
                <StepperTrigger>
                  <StepperIndicator>{index + 1}</StepperIndicator>
                </StepperTrigger>
                <StepperTitle>{step.title}</StepperTitle>
                <StepperDescription>{step.description}</StepperDescription>
                {index < steps.length - 1 && <StepperSeparator />}
              </StepperItem>
            ))}
          </StepperList>
        </Stepper>
      ))}
    </div>
  )
}

export { UiSdkStepperCompact }
