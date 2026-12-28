import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"

import { BlockFrame } from "@/components/blocks/block-frame"

afterEach(cleanup)

it("drops the loading message once the preview has loaded", () => {
  render(<BlockFrame name="chat-thread" title="Chat Thread" />)
  expect(screen.getByText("Loading Chat Thread")).toBeTruthy()
  fireEvent.load(screen.getByTitle("Chat Thread preview"))
  expect(screen.queryByText("Loading Chat Thread")).toBeNull()
})
