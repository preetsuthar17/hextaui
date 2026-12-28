import { expect, it, vi } from "vitest"

import { decodeCompactHtml } from "@/lib/pro/compact-html"
import { getProItem } from "@/lib/pro/server"

vi.mock("@/lib/pro/generated/items.json", () => ({
  default: {
    sample: {
      free: false,
      registry: {
        name: "sample",
        files: [{ path: "a.ts", type: "registry:file", target: "a.ts" }],
      },
      files: [
        { path: "a.ts", code: "a", compact: { head: "<code>", runs: "k1" } },
      ],
    },
  },
}))

vi.mock("@/lib/pro/compact-html", { spy: true })

it("decodes the highlighted html only when it is read", () => {
  const item = getProItem("sample")!
  expect(JSON.parse(JSON.stringify(item.registry)).files[0].content).toBe("a")
  expect(decodeCompactHtml).not.toHaveBeenCalled()

  const [file] = JSON.parse(JSON.stringify(item.files))
  expect(Object.keys(file)).toEqual(["path", "code", "html"])
  expect(file.html).toBe(
    "<code><span class=line><span class=hk>a</span></span></code></pre>"
  )
  expect(decodeCompactHtml).toHaveBeenCalledTimes(1)
})
