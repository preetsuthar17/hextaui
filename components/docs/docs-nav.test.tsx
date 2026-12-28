import { render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"

import { DocsNav } from "@/components/docs/docs-nav"

let pathname = "/docs/button"

vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: () => pathname,
  useRouter: () => ({ prefetch() {} }),
}))

const sections = [
  { title: "Actions", items: [{ title: "Button", href: "/docs/button" }] },
  {
    title: "Hooks",
    collapsed: true,
    items: [{ title: "useToday", href: "/docs/use-today" }],
  },
]

test("a closed group opens when the current page is inside it", () => {
  const { rerender } = render(<DocsNav sections={sections} />)
  const group = screen.getByText("Hooks").closest("details")

  expect(group?.open).toBe(false)
  expect(group?.querySelector("a")?.getAttribute("href")).toBe(
    "/docs/use-today"
  )

  pathname = "/docs/use-today"
  rerender(<DocsNav sections={[...sections]} />)

  expect(group?.open).toBe(true)
})
