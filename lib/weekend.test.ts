import { describe, expect, it } from "vitest"

import { getSunday, getUpcomingWeekends, getWeekend } from "@/lib/weekend"

describe("getWeekend", () => {
  it.each([
    [new Date(2026, 11, 28, 9), new Date(2027, 0, 2)],
    [new Date(2027, 0, 1, 23, 59), new Date(2027, 0, 2)],
    [new Date(2027, 0, 2, 12), new Date(2027, 0, 2)],
    [new Date(2027, 0, 3, 23), new Date(2027, 0, 2)],
    [new Date(2027, 0, 4), new Date(2027, 0, 9)],
  ])("finds the Saturday for %s", (now, saturday) => {
    expect(getWeekend(now)).toEqual(saturday)
  })

  it("crosses the month on Sunday", () => {
    expect(getSunday(new Date(2027, 0, 30))).toEqual(new Date(2027, 0, 31))
    expect(getSunday(new Date(2026, 9, 31))).toEqual(new Date(2026, 10, 1))
  })

  it("lists the weekends that follow", () => {
    expect(
      getUpcomingWeekends(new Date(2027, 0, 23), 3).map(
        ({ saturday }) => saturday
      )
    ).toEqual([
      new Date(2027, 0, 23),
      new Date(2027, 0, 30),
      new Date(2027, 1, 6),
    ])
  })
})
