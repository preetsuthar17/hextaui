import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Link from "@/components/site/link"

const nav = vi.hoisted(() => ({ pathname: "/", prefetch: vi.fn() }))

vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useRouter: () => ({ prefetch: nav.prefetch }),
}))

afterEach(() => {
  cleanup()
  nav.pathname = "/"
  nav.prefetch.mockClear()
})

const intents = {
  hover: fireEvent.pointerEnter,
  press: fireEvent.pointerDown,
  focus: fireEvent.focus,
}

describe("Link", () => {
  it.each(Object.entries(intents))(
    "prefetches the localized page on %s and keeps the caller's handler",
    (_, fire) => {
      nav.pathname = "/es/docs"
      const handler = vi.fn()
      render(
        <Link
          href="/docs/button"
          onPointerEnter={handler}
          onPointerDown={handler}
          onFocus={handler}
        >
          Button
        </Link>
      )
      expect(nav.prefetch).not.toHaveBeenCalled()
      fire(screen.getByRole("link"))
      expect(nav.prefetch).toHaveBeenCalledExactlyOnceWith("/es/docs/button")
      expect(handler).toHaveBeenCalledOnce()
    }
  )

  it.each([
    ["an external href", { href: "https://example.com" }],
    ["a hash", { href: "#props" }],
    ["an object href", { href: { pathname: "/docs" } }],
    ["prefetch={false}", { href: "/docs", prefetch: false }],
  ])("doesn't prefetch %s", (_, props) => {
    render(<Link {...props}>Link</Link>)
    for (const fire of Object.values(intents)) fire(screen.getByRole("link"))
    expect(nav.prefetch).not.toHaveBeenCalled()
  })
})
