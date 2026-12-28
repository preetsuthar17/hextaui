import { afterEach, describe, expect, it } from "vitest"

import { arrivalScript } from "@/lib/arrival-script"

const { dataset } = document.documentElement

function arrive(url: string) {
  window.history.replaceState(null, "", url)
  new Function(arrivalScript)()
}

describe("arrivalScript", () => {
  afterEach(() => {
    delete dataset.from
    window.history.replaceState(null, "", "/")
  })

  it("marks visitors from the shadcn directory", () => {
    arrive("/?utm_source=ui.shadcn.com")
    expect(dataset.from).toBe("shadcn")
  })

  it("leaves everyone else alone", () => {
    arrive("/?utm_source=x")
    expect(dataset.from).toBeUndefined()
  })
})
