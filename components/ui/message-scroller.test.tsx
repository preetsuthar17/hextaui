import * as React from "react"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "./message-scroller"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function slot(name: string) {
  return document.querySelector<HTMLElement>(`[data-slot="${name}"]`)
}

function Thread({ count = 3 }: { count?: number }) {
  return (
    <MessageScrollerProvider>
      <MessageScroller>
        <MessageScrollerViewport aria-label="Conversation">
          <MessageScrollerContent>
            {Array.from({ length: count }, (_, index) => (
              <MessageScrollerItem key={index} messageId={`m${index}`}>
                Message {index}
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton />
      </MessageScroller>
    </MessageScrollerProvider>
  )
}

describe("MessageScroller", () => {
  it("renders a labelled region with a log of messages", () => {
    render(<Thread />)

    expect(screen.getByRole("region", { name: "Conversation" })).toBe(
      slot("message-scroller-viewport")
    )
    expect(screen.getByRole("log")).toBe(slot("message-scroller-content"))
    expect(
      document.querySelectorAll("[data-slot=message-scroller-item]")
    ).toHaveLength(3)
    expect(slot("message-scroller-item")?.getAttribute("data-message-id")).toBe(
      "m0"
    )
  })

  it("leaves a pixel around each item so borders are not clipped", () => {
    render(<Thread />)
    const classes = slot("message-scroller-item")!.className.split(" ")
    expect(classes).toContain("-m-px")
    expect(classes).toContain("p-px")
  })

  it("keeps the jump button out of the way while there is nothing to jump to", () => {
    render(<Thread />)
    const button = slot("message-scroller-button")

    expect(button?.getAttribute("data-direction")).toBe("end")
    expect(button?.getAttribute("data-active")).toBe("false")
    expect(button?.getAttribute("tabindex")).toBe("-1")
    expect(button?.textContent).toContain("Scroll to latest")
    expect(button?.hasAttribute("data-unseen")).toBe(false)
  })

  it("server renders", () => {
    const html = renderToString(<Thread count={2} />)
    expect(html).toContain('data-slot="message-scroller"')
    expect(html).toContain('role="log"')
  })

  describe("the room kept under a finished reply", () => {
    function hold() {
      const watched = new Map<Element, () => void>()
      vi.stubGlobal(
        "ResizeObserver",
        class {
          run: () => void
          constructor(run: () => void) {
            this.run = run
          }
          observe(node: Element) {
            if (node.hasAttribute("data-message-scroller-spacer")) {
              watched.set(node, this.run)
            }
          }
          unobserve() {}
          disconnect() {}
        }
      )
      vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
        function (this: Element) {
          const height = this.hasAttribute("data-message-scroller-spacer")
            ? 100
            : 900
          return new DOMRect(0, 0, 400, height)
        }
      )
      render(<Thread />)
      for (const run of watched.values()) run()
      const content = slot("message-scroller-content")!
      expect(content.style.minHeight).toBe("900px")
      return content
    }

    it("stays while someone presses, taps or types inside a message", () => {
      const content = hold()
      const message = slot("message-scroller-item")!
      fireEvent.pointerDown(message)
      fireEvent.touchStart(message)
      fireEvent.keyDown(message, { key: "Enter" })
      fireEvent.keyDown(message, { key: "a" })
      expect(content.style.minHeight).toBe("900px")
    })

    it.each([
      ["the wheel", (node: Element) => fireEvent.wheel(node)],
      ["a finger", (node: Element) => fireEvent.touchMove(node)],
      ["Page Up", (node: Element) => fireEvent.keyDown(node, { key: "PageUp" })],
      ["the scrollbar", (node: Element) => fireEvent.pointerDown(node)],
    ])("goes when someone scrolls with %s", (_, scroll) => {
      const content = hold()
      scroll(slot("message-scroller-viewport")!)
      expect(content.style.minHeight).toBe("")
    })

    it("stays while arrow keys move the caret in a field", () => {
      const content = hold()
      const field = document.createElement("textarea")
      slot("message-scroller-item")!.append(field)
      fireEvent.keyDown(field, { key: "ArrowUp" })
      expect(content.style.minHeight).toBe("900px")
    })
  })
})
