import { act, cleanup, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

const observers = new Map<
  string,
  (records: { target: Element; isIntersecting: boolean }[]) => void
>()

class FakeObserver {
  constructor(
    callback: (records: never[]) => void,
    { rootMargin }: { rootMargin: string }
  ) {
    observers.set(rootMargin, callback as never)
  }
  observe() {}
  unobserve() {}
}

beforeEach(() => {
  vi.resetModules()
  vi.useFakeTimers()
  vi.stubGlobal("IntersectionObserver", FakeObserver)
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

it("mounts near the screen, unmounts far away and keeps previews while offline", async () => {
  const { useNearView } = await import("@/components/site/use-in-view-once")
  function Card() {
    const [ref, near] = useNearView<HTMLDivElement>()
    return <div ref={ref}>{near ? "preview" : "empty"}</div>
  }
  const { container } = render(<Card />)
  const target = container.firstElementChild!
  const cross = (margin: string, isIntersecting: boolean) =>
    act(async () => {
      observers.get(margin)!([{ target, isIntersecting }])
      await vi.advanceTimersByTimeAsync(2000)
    })

  await cross("400px 0px", true)
  expect(screen.getByText("preview")).toBeTruthy()

  await cross("400px 0px", false)
  expect(screen.getByText("preview")).toBeTruthy()

  const online = vi.spyOn(navigator, "onLine", "get").mockReturnValue(false)
  await cross("1000px 0px", false)
  expect(screen.getByText("preview")).toBeTruthy()

  online.mockReturnValue(true)
  await cross("1000px 0px", false)
  expect(screen.getByText("empty")).toBeTruthy()

  await cross("400px 0px", true)
  expect(screen.getByText("preview")).toBeTruthy()
})
