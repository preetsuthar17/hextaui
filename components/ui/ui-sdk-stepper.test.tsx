import * as React from "react"
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { createAgent } from "@ui-sdk/react/agent"
import { afterEach, describe, expect, it, vi } from "vitest"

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
} from "./ui-sdk-stepper"

afterEach(cleanup)

const steps = [
  { value: "address", title: "Address", description: "Where it ships" },
  { value: "shipping", title: "Shipping", description: "How fast" },
  { value: "payment", title: "Payment", description: "How you pay" },
]

function Example(props: React.ComponentProps<typeof Stepper>) {
  return (
    <Stepper aria-label="Checkout" {...props}>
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
      {steps.map((step) => (
        <StepperPanel key={step.value} value={step.value}>
          {`${step.title} form`}
        </StepperPanel>
      ))}
      <StepperPrevious>Back</StepperPrevious>
      <StepperNext>Next</StepperNext>
    </Stepper>
  )
}

describe("UI SDK Stepper", () => {
  it("renders a named group of step buttons with the first step current", () => {
    const { getByRole, getAllByRole, getByText, queryByText } = render(
      <Example />
    )
    expect(getByRole("group", { name: "Checkout" })).toBeTruthy()
    const address = getByRole("button", { name: "Address" })
    expect(address.getAttribute("aria-current")).toBe("step")
    expect(getAllByRole("listitem")).toHaveLength(3)
    expect(getByText("Address form")).toBeTruthy()
    expect(queryByText("Shipping form")).toBeNull()
  })

  it("keeps steps past the next one out of reach while linear", () => {
    const onValueChange = vi.fn()
    const { getByRole } = render(<Example onValueChange={onValueChange} />)
    const payment = getByRole("button", { name: "Payment" })
    expect(payment.getAttribute("aria-disabled")).toBe("true")
    fireEvent.click(payment)
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("moves with Next and Back and marks finished steps complete", () => {
    const onValueChange = vi.fn()
    const { getByRole, getByText, container } = render(
      <Example onValueChange={onValueChange} />
    )
    fireEvent.click(getByRole("button", { name: "Next" }))
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("shipping")
    expect(onValueChange.mock.calls.at(-1)?.[1].reason).toBe("next-press")
    expect(getByText("Shipping form")).toBeTruthy()
    const indicators = container.querySelectorAll(
      '[data-slot="stepper-indicator"]'
    )
    expect(indicators[0].hasAttribute("data-complete")).toBe(true)
    expect(indicators[1].hasAttribute("data-current")).toBe(true)
    fireEvent.click(getByRole("button", { name: "Back" }))
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("address")
  })

  it("stays on a step when the change is canceled", () => {
    const { getByRole } = render(
      <Example
        onValueChange={(_, details) => {
          if (details.reason === "next-press") details.cancel()
        }}
      />
    )
    fireEvent.click(getByRole("button", { name: "Next" }))
    expect(
      getByRole("button", { name: "Address" }).getAttribute("aria-current")
    ).toBe("step")
  })

  it("lets a controller jump to a step it can reach", () => {
    const controller = createStepperController()
    const { getByRole } = render(<Example controller={controller} />)
    let moved = false
    act(() => {
      moved = controller.setValue("payment")
    })
    expect(moved).toBe(false)
    act(() => {
      controller.next()
    })
    expect(controller.getValue()).toBe("shipping")
    expect(
      getByRole("button", { name: "Shipping" }).getAttribute("aria-current")
    ).toBe("step")
  })

  it("names steps for agents by their titles, not their numbers", async () => {
    const agent = createAgent({ allow: () => true })
    render(<Example />)
    const stepper = agent.snapshot().find((entry) => entry.label === "Checkout")
    expect(stepper?.actions).toEqual(["setValue"])
    expect(stepper?.items?.map((item) => item.label)).toEqual([
      "Address",
      "Shipping",
      "Payment",
    ])
    await act(async () => {
      await agent.act({
        steps: [{ ref: stepper!.ref, action: "setValue", args: ["shipping"] }],
      })
    })
    expect(agent.snapshot()[0].value).toBe("shipping")
  })

  it("renders the steps and the current panel on the server", () => {
    const html = renderToString(<Example defaultValue="shipping" />)
    expect(html).toContain('aria-current="step"')
    expect(html).toContain("Shipping form")
    expect(html).not.toContain("Address form")
  })
})
