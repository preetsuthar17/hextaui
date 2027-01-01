"use client"

import * as React from "react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/ui-sdk-stepper"

const steps = [
  { value: "account", title: "Account" },
  { value: "workspace", title: "Workspace" },
  { value: "done", title: "Done" },
]

function UiSdkStepperValidation() {
  const [email, setEmail] = React.useState("")
  const [workspace, setWorkspace] = React.useState("")
  const [error, setError] = React.useState<{
    field: "email" | "workspace"
    message: string
  } | null>(null)

  return (
    <Stepper
      aria-label="Sign up"
      className="w-full max-w-md"
      onValueChange={(value, details) => {
        if (
          details.reason !== "next-press" &&
          details.reason !== "item-press"
        ) {
          return
        }
        if (value !== "account" && !/^\S+@\S+\.\S+$/.test(email)) {
          setError({
            field: "email",
            message: "Enter an email address like ada@example.com.",
          })
          details.cancel()
          return
        }
        if (value === "done" && workspace.trim() === "") {
          setError({ field: "workspace", message: "Name your workspace." })
          details.cancel()
          return
        }
        setError(null)
      }}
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
      <StepperPanel value="account" keepMounted>
        <div className="grid gap-2">
          <Label htmlFor="stepper-email">Email</Label>
          <Input
            id="stepper-email"
            type="email"
            autoComplete="email"
            value={email}
            aria-invalid={error?.field === "email" || undefined}
            aria-describedby="stepper-error"
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </StepperPanel>
      <StepperPanel value="workspace" keepMounted>
        <div className="grid gap-2">
          <Label htmlFor="stepper-workspace">Workspace name</Label>
          <Input
            id="stepper-workspace"
            value={workspace}
            aria-invalid={error?.field === "workspace" || undefined}
            aria-describedby="stepper-error"
            onChange={(event) => setWorkspace(event.target.value)}
          />
        </div>
      </StepperPanel>
      <StepperPanel value="done">
        <p className="text-sm text-muted-foreground">
          {`${workspace.trim() || "Your workspace"} is ready for ${email}.`}
        </p>
      </StepperPanel>
      <p
        id="stepper-error"
        role="status"
        className="min-h-5 text-sm text-destructive"
      >
        {error?.message}
      </p>
      <div className="flex justify-end gap-2">
        <StepperPrevious>Back</StepperPrevious>
        <StepperNext>Continue</StepperNext>
      </div>
    </Stepper>
  )
}

export { UiSdkStepperValidation }
