import fs from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

const root = path.resolve(import.meta.dirname, "..")
const edgeToken = /(?:control|popover)-edge/
const edge =
  /(?<![\w-]|forced-colors:)(?:(?:inset-)?ring-\(length:--hairline\)|border(?:-[trblxyse])?)(?![\w/-])/g

function sources(directory: string): string[] {
  return fs
    .readdirSync(path.join(root, directory), {
      recursive: true,
      encoding: "utf8",
    })
    .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
    .map((file) => fs.readFileSync(path.join(root, directory, file), "utf8"))
}

function countEdges(source: string) {
  return [...source.matchAll(/"[^"\n]*"/g)].reduce((total, [text]) => {
    const edges = text.match(edge)?.length ?? 0
    return total + (edges > 0 && edgeToken.test(text) ? edges - 1 : edges)
  }, 0)
}

const budgets = {
  "components/ui": 40,
  "components/docs": 1,
  "components/blocks": 0,
  "components/site": 0,
  "components/account": 0,
  "components/blog": 7,
  app: 8,
}

describe("design rules", () => {
  it("counts borders and hairline rings, not other utilities", () => {
    expect(
      countEdges(
        '"border p-2 dark:border-t inset-ring-(length:--hairline) border-border ring-3 forced-colors:border"'
      )
    ).toBe(3)
  })

  it.each(Object.entries(budgets))(
    "keeps hand-written edges in %s at its budget",
    (directory, budget) => {
      const total = sources(directory).reduce(
        (sum, source) => sum + countEdges(source),
        0
      )
      expect(total, "Lower the budget if you removed edges").toBe(budget)
    }
  )
})
