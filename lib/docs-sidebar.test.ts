import { expect, test } from "vitest"

import { docsNav, docsSidebar } from "@/lib/docs"

test("the sidebar lists every docs page exactly once", () => {
  const hrefs = (sections: typeof docsNav) =>
    sections.flatMap((section) => section.items.map((item) => item.href)).sort()

  expect(hrefs(docsSidebar)).toEqual(hrefs(docsNav))
})
