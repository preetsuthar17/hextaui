import { beforeEach, describe, expect, it, vi } from "vitest"

import { heroRevealScript } from "@/lib/hero-reveal"

const { dataset } = document.documentElement

function run(search: string) {
  window.history.replaceState(null, "", `/${search}`)
  new Function(heroRevealScript)()
}

describe("heroRevealScript", () => {
  beforeEach(() => {
    vi.useFakeTimers()
    sessionStorage.clear()
    delete dataset.from
    delete dataset.heroReveal
    return () => vi.useRealTimers()
  })

  it("marks shadcn directory visits and skips the animation", () => {
    run("?utm_source=ui.shadcn.com&utm_medium=referral&utm_campaign=directory")
    expect(dataset.from).toBe("shadcn")
    expect(dataset.heroReveal).toBeUndefined()
  })

  it.each(["", "?utm_source=x", "?utm_source=ui.shadcn.com.evil"])(
    "keeps the normal hero for %j",
    (search) => {
      run(search)
      expect(dataset.from).toBeUndefined()
      expect(dataset.heroReveal).toBe("")
      vi.runAllTimers()
      expect(dataset.heroReveal).toBeUndefined()
      run(search)
      expect(dataset.heroReveal).toBeUndefined()
    }
  )

  it("ignores blocked session storage", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked")
    })
    expect(() => run("")).not.toThrow()
    expect(dataset.heroReveal).toBeUndefined()
  })
})
