import { IconFileSearch, IconPencil, IconTestPipe } from "@tabler/icons-react"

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
  {
    value: "read",
    title: "Read the code",
    description: "12 files",
    icon: IconFileSearch,
  },
  {
    value: "edit",
    title: "Make the change",
    description: "3 files changed",
    icon: IconPencil,
  },
  {
    value: "test",
    title: "Run the tests",
    description: "Waiting",
    icon: IconTestPipe,
  },
]

function UiSdkStepperIcons() {
  return (
    <Stepper
      aria-label="Agent plan"
      orientation="vertical"
      defaultValue="edit"
      className="w-full max-w-xs"
    >
      <StepperList>
        {steps.map((step, index) => (
          <StepperItem key={step.value} value={step.value}>
            <StepperTrigger>
              <StepperIndicator>
                <step.icon />
              </StepperIndicator>
            </StepperTrigger>
            <StepperTitle>{step.title}</StepperTitle>
            <StepperDescription>{step.description}</StepperDescription>
            {index < steps.length - 1 && <StepperSeparator />}
          </StepperItem>
        ))}
      </StepperList>
    </Stepper>
  )
}

export { UiSdkStepperIcons }
