import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperPanel,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/ui/ui-sdk-stepper"

const steps = [
  { value: "basics", title: "Basics" },
  { value: "details", title: "Details" },
  { value: "media", title: "Media" },
  { value: "publish", title: "Publish" },
]

function UiSdkStepperNonLinear() {
  return (
    <Stepper
      aria-label="New listing"
      linear={false}
      defaultValue="details"
      className="w-full max-w-xl"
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
      {steps.map((step) => (
        <StepperPanel key={step.value} value={step.value}>
          <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">{`${step.title} of the listing.`}</div>
        </StepperPanel>
      ))}
    </Stepper>
  )
}

export { UiSdkStepperNonLinear }
