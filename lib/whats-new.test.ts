import { beforeEach, describe, expect, it, vi } from "vitest"

import { changelog, type ChangelogEntry } from "@/lib/changelog"
import {
  allowsWhatsNew,
  markWhatsNewSeen,
  pickWhatsNew,
  readWhatsNewSeen,
  seenKey,
} from "@/lib/whats-new"

const entry = (date: string, highlights?: string[]): ChangelogEntry => ({
  date,
  title: `Release ${date}`,
  body: ["First line.", "Second line."],
  highlights,
})

describe("changelog", () => {
  it("gives every entry its own date, because the date is its link and its id", () => {
    const dates = changelog.map(({ date }) => date)
    expect(new Set(dates).size).toBe(dates.length)
    expect(dates).toEqual([...dates].sort().reverse())
  })
})

describe("pickWhatsNew", () => {
  it("announces the newest entry with highlights", () => {
    expect(
      pickWhatsNew([
        entry("2026-12-20"),
        entry("2026-11-01", ["Old"]),
        entry("2026-12-10", ["New"]),
      ])
    ).toEqual({
      id: "2026-12-10",
      title: "Release 2026-12-10",
      body: "First line.",
      points: ["New"],
    })
  })

  it("announces nothing without highlights", () => {
    expect(pickWhatsNew([])).toBeNull()
    expect(
      pickWhatsNew([entry("2026-12-20"), entry("2026-12-10", [])])
    ).toBeNull()
  })

  it("keeps every real entry to one to three highlights", () => {
    for (const { highlights } of changelog) {
      if (!highlights) continue
      expect(highlights.length).toBeGreaterThan(0)
      expect(highlights.length).toBeLessThanOrEqual(3)
    }
  })
})

describe("allowsWhatsNew", () => {
  it("stays off buying, account, legal and changelog pages", () => {
    for (const path of [
      "/pricing",
      "/account",
      "/legal/privacy",
      "/changelog/",
    ]) {
      expect(allowsWhatsNew(path)).toBe(false)
    }
    for (const path of ["/", "/docs/button", "/pricing-guide"]) {
      expect(allowsWhatsNew(path)).toBe(true)
    }
  })
})

describe("seen announcement", () => {
  beforeEach(() => localStorage.clear())

  it("stays closed for this visit when saving fails", () => {
    localStorage.setItem(seenKey, "2026-11-01")
    expect(readWhatsNewSeen()).toBe("2026-11-01")
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("full")
    })
    markWhatsNewSeen("2026-12-20")
    expect(readWhatsNewSeen()).toBe("2026-12-20")
  })
})
