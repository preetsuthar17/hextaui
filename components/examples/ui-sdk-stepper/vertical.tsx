"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  createStepperController,
} from "@/components/ui/ui-sdk-stepper"

const steps = [
  { value: "account", title: "Account", description: "Your name and email" },
  {
    value: "workspace",
    title: "Workspace",
    description: "Name it and pick a region",
    completed: true,
  },
  { value: "invite", title: "Invite", description: "Bring your team" },
  {
    value: "billing",
    title: "Billing",
    description: "Not on the free plan",
    disabled: true,
  },
]

function UiSdkStepperVertical() {
  const [stepper] = React.useState(() => createStepperController())

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        onClick={() => stepper.setValue("invite")}
      >
        Skip to Invite
      </Button>
      <Stepper
        aria-label="Setup"
        orientation="vertical"
        loop={false}
        controller={stepper}
        className="sm:grid sm:grid-cols-[13rem_minmax(0,1fr)]"
      >
        <StepperList className="sm:row-span-2">
          {steps.map((step, index) => (
            <StepperItem
              key={step.value}
              value={step.value}
              completed={step.completed}
              disabled={step.disabled}
            >
              <StepperTrigger>
                <StepperIndicator>{index + 1}</StepperIndicator>
              </StepperTrigger>
              <StepperTitle>{step.title}</StepperTitle>
              <StepperDescription>{step.description}</StepperDescription>
              {index < steps.length - 1 && <StepperSeparator />}
            </StepperItem>
          ))}
        </StepperList>
        {steps.map((step) => (
          <StepperPanel key={step.value} value={step.value}>
            <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">{`${step.title} settings.`}</div>
          </StepperPanel>
        ))}
        <div className="flex gap-2 self-end">
          <StepperPrevious>Back</StepperPrevious>
          <StepperNext>Next</StepperNext>
        </div>
      </Stepper>
    </div>
  )
}

export { UiSdkStepperVertical }
