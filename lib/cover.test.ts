import { expect, test } from "vitest"

import { getCoverHref } from "@/lib/cover"
import { getCoverPalette, renderCover } from "@/lib/cover-art"
import { getCoverPaths } from "@/lib/cover-pages"

test("a page always gets the same cover and no two pages share one", () => {
  const paths = getCoverPaths()
  const draw = (path: string) =>
    Buffer.from(renderCover(path, 48).pixels).toString("base64")
  const covers = paths.map(draw)

  expect(covers).toEqual(paths.map(draw))
  expect(new Set(covers).size).toBe(paths.length)
})

test("covers that follow each other use different colors", () => {
  const palettes = getCoverPaths().map(getCoverPalette)

  for (let index = 1; index < palettes.length; index++) {
    expect(palettes[index]).not.toBe(palettes[index - 1])
  }
})

test("covers live next to the page path", () => {
  expect(getCoverHref("/blog/shadcn-ui-states")).toBe(
    "/covers/blog/shadcn-ui-states.webp"
  )
})
