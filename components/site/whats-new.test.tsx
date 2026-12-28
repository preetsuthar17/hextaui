import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

const nav = vi.hoisted(() => ({ pathname: "/" }))

vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useRouter: () => ({ prefetch() {} }),
}))

const item = {
  id: "2026-12-20",
  title: "Big release",
  body: "What changed.",
  points: ["One", "Two"],
}
const seenKey = "hextaui-whats-new-seen"
const offKey = "hextaui-whats-new-off"
const consentKey = "hextaui-analytics-consent"

const fetchMock = vi.fn()

function account(body: unknown, status = 200) {
  fetchMock.mockImplementation(
    async () =>
      new Response(JSON.stringify(body), {
        status,
        headers: { "content-type": "application/json" },
      })
  )
}

async function show(next = item) {
  const { WhatsNew } = await import("@/components/site/whats-new")
  const view = render(<WhatsNew item={next} />)
  await act(() => new Promise((resolve) => setTimeout(resolve, 50)))
  return view
}

const dialog = () => screen.queryByRole("dialog")

describe("WhatsNew", () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubGlobal("fetch", fetchMock)
    fetchMock.mockReset()
    localStorage.clear()
    localStorage.setItem(consentKey, "denied")
    nav.pathname = "/"
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it("shows on a first visit without calling the API", async () => {
    await show()
    await waitFor(() => expect(dialog()).not.toBeNull())
    expect(screen.getByText("Big release")).toBeTruthy()
    expect(screen.getByText("Two")).toBeTruthy()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("waits for the cookie answer", async () => {
    localStorage.removeItem(consentKey)
    await show()
    expect(dialog()).toBeNull()
    localStorage.setItem(consentKey, "denied")
    act(() => {
      window.dispatchEvent(new StorageEvent("storage", { key: consentKey }))
    })
    await waitFor(() => expect(dialog()).not.toBeNull())
  })

  it.each([
    ["Got it", () => fireEvent.click(screen.getByText("Got it"))],
    ["Close", () => fireEvent.click(screen.getByLabelText("Close"))],
    [
      "Escape",
      () => fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" }),
    ],
    [
      "the changelog link",
      () => {
        const link = screen.getByText("Read the changelog").closest("a")
        expect(link?.getAttribute("href")).toBe("/changelog#2026-12-20")
        link?.addEventListener("click", (event) => event.preventDefault())
        fireEvent.click(link as HTMLElement)
      },
    ],
  ])("stays closed after %s until a newer release", async (_name, close) => {
    const view = await show()
    await waitFor(() => expect(dialog()).not.toBeNull())
    close()
    await waitFor(() => expect(dialog()).toBeNull())
    expect(localStorage.getItem(seenKey)).toBe(item.id)

    view.unmount()
    const again = await show()
    expect(dialog()).toBeNull()

    again.unmount()
    await show({ ...item, id: "2026-12-27", title: "Newer release" })
    await waitFor(() => expect(screen.getByText("Newer release")).toBeTruthy())
  })

  it("stays off quiet pages, translated ones included", async () => {
    nav.pathname = "/pricing"
    await show()
    expect(dialog()).toBeNull()
    cleanup()
    nav.pathname = "/de/docs/button"
    await show()
    await waitFor(() => expect(dialog()).not.toBeNull())
  })

  it("respects the account’s choice on a new device", async () => {
    localStorage.setItem("hextaui-signed-in", "1")
    account({ pro: false, whatsNew: false })
    await show()
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(dialog()).toBeNull()
    expect(localStorage.getItem(offKey)).toBe("1")
  })

  it("shows again once the account turns it back on", async () => {
    localStorage.setItem("hextaui-signed-in", "1")
    localStorage.setItem(offKey, "1")
    account({ pro: false, whatsNew: true })
    await show()
    await waitFor(() => expect(dialog()).not.toBeNull())
  })

  it("uses the last known choice when the account can’t load", async () => {
    localStorage.setItem("hextaui-signed-in", "1")
    localStorage.setItem(offKey, "1")
    account({}, 500)
    await show()
    expect(dialog()).toBeNull()
  })
})
