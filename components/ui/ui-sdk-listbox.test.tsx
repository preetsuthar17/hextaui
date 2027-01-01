import * as React from "react"
import { act, cleanup, fireEvent, render } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { createAgent } from "@ui-sdk/react/agent"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  Listbox,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  createListboxController,
} from "./ui-sdk-listbox"

afterEach(cleanup)

const models = [
  { value: "fast", label: "Fast" },
  { value: "balanced", label: "Balanced" },
  { value: "deep", label: "Deep thinking" },
]

function Models(props: {
  defaultValue?: string
  name?: string
  onValueChange?: (value: string | null, details: { reason: string }) => void
}) {
  return (
    <Listbox aria-label="Model" {...props}>
      {models.map((model) => (
        <ListboxItem
          key={model.value}
          value={model.value}
          disabled={model.value === "deep"}
        >
          <ListboxItemIcon>
            <svg />
          </ListboxItemIcon>
          {model.label}
          <ListboxItemIndicator />
        </ListboxItem>
      ))}
    </Listbox>
  )
}

describe("UI SDK Listbox", () => {
  it("renders a named listbox of options with the default selected", () => {
    const { getByRole, getAllByRole } = render(
      <Models defaultValue="balanced" />
    )
    expect(getByRole("listbox", { name: "Model" })).toBeTruthy()
    const options = getAllByRole("option")
    expect(options).toHaveLength(3)
    expect(options[1].getAttribute("aria-selected")).toBe("true")
    expect(options[1].hasAttribute("data-selected")).toBe(true)
  })

  it("selects on press and skips disabled options", () => {
    const onValueChange = vi.fn()
    const { getByRole } = render(<Models onValueChange={onValueChange} />)
    fireEvent.click(getByRole("option", { name: "Fast" }))
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("fast")
    expect(onValueChange.mock.calls.at(-1)?.[1].reason).toBe("item-press")
    onValueChange.mockClear()
    fireEvent.click(getByRole("option", { name: "Deep thinking" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it("keeps a multiple selection as an array and lets a controller select all", () => {
    const controller = createListboxController<string, true>()
    const onValueChange = vi.fn()
    const { getAllByRole } = render(
      <Listbox
        aria-label="Notify me about"
        multiple
        defaultValue={["mentions"]}
        controller={controller}
        onValueChange={onValueChange}
      >
        <ListboxItem value="comments">Comments</ListboxItem>
        <ListboxItem value="mentions">Mentions</ListboxItem>
        <ListboxItem value="billing">Billing</ListboxItem>
      </Listbox>
    )
    fireEvent.click(getAllByRole("option")[0])
    expect(onValueChange.mock.calls.at(-1)?.[0]).toEqual([
      "mentions",
      "comments",
    ])
    act(() => {
      controller.selectAll()
    })
    expect(controller.getValue()).toHaveLength(3)
    act(() => {
      controller.clear()
    })
    expect(controller.getValue()).toEqual([])
  })

  it("submits its value under its name", () => {
    const { container } = render(
      <form>
        <Models name="model" defaultValue="fast" />
      </form>
    )
    const data = new FormData(container.querySelector("form")!)
    expect(data.get("model")).toBe("fast")
  })

  it("lines up options without icons when others have them", () => {
    const { getAllByRole, container } = render(
      <Listbox aria-label="Sort">
        <ListboxItem value="new">
          <ListboxItemIcon>
            <svg />
          </ListboxItemIcon>
          Newest
        </ListboxItem>
        <ListboxItem value="old">Oldest</ListboxItem>
      </Listbox>
    )
    expect(
      container
        .querySelector('[data-slot="listbox"]')
        ?.hasAttribute("data-has-icons")
    ).toBe(true)
    const [withIcon, withoutIcon] = getAllByRole("option")
    expect(withIcon.hasAttribute("data-has-icon")).toBe(true)
    expect(withoutIcon.hasAttribute("data-has-icon")).toBe(false)
  })

  it("lets an agent read the options by their text and choose one", async () => {
    const agent = createAgent({ allow: () => true })
    const onValueChange = vi.fn()
    render(<Models onValueChange={onValueChange} />)
    const listbox = agent.snapshot().find((entry) => entry.label === "Model")
    expect(listbox?.actions).toEqual(["setValue", "clear", "selectAll"])
    expect(listbox?.items?.map((item) => item.label)).toEqual([
      "Fast",
      "Balanced",
      "Deep thinking",
    ])
    await act(async () => {
      await agent.act({
        steps: [{ ref: listbox!.ref, action: "setValue", args: ["balanced"] }],
      })
    })
    expect(onValueChange.mock.calls.at(-1)?.[0]).toBe("balanced")
    expect(onValueChange.mock.calls.at(-1)?.[1].source).toBe("agent")
  })

  it("renders the selection and its hidden input on the server", () => {
    const html = renderToString(<Models name="model" defaultValue="fast" />)
    expect(html).toContain('role="listbox"')
    expect(html).toContain('aria-selected="true"')
    expect(html).toContain('name="model"')
  })
})
