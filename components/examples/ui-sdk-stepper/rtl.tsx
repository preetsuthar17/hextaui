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
  { value: "address", title: "العنوان", content: "أدخل عنوان الشحن." },
  { value: "shipping", title: "الشحن", content: "اختر طريقة التوصيل." },
  { value: "payment", title: "الدفع", content: "أضف بطاقة." },
]

function UiSdkStepperRtl() {
  return (
    <div dir="rtl" lang="ar" className="w-full max-w-md">
      <Stepper aria-label="الدفع والشحن">
        <StepperList>
          {steps.map((step, index) => (
            <StepperItem key={step.value} value={step.value}>
              <StepperTrigger>
                <StepperIndicator>
                  {(index + 1).toLocaleString("ar-EG")}
                </StepperIndicator>
              </StepperTrigger>
              <StepperTitle>{step.title}</StepperTitle>
              {index < steps.length - 1 && <StepperSeparator />}
            </StepperItem>
          ))}
        </StepperList>
        {steps.map((step) => (
          <StepperPanel key={step.value} value={step.value}>
            <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
              {step.content}
            </div>
          </StepperPanel>
        ))}
        <div className="flex justify-end gap-2">
          <StepperPrevious>السابق</StepperPrevious>
          <StepperNext>التالي</StepperNext>
        </div>
      </Stepper>
    </div>
  )
}

export { UiSdkStepperRtl }
