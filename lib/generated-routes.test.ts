import { existsSync, readdirSync, readFileSync } from "node:fs"
import path from "node:path"

import { describe, expect, it } from "vitest"

import sitemap from "@/app/sitemap"
import { getAllDocsExamples } from "@/lib/docs-pages"
import { localizedDocsSlugs } from "@/lib/i18n/pages"
import { getShadcnComparisons } from "@/lib/shadcn-compare"

const root = process.cwd()
const examples = await getAllDocsExamples()
const sitemapPaths = sitemap().map((entry) => new URL(entry.url).pathname)

function routeSlugs(dir: string, page = "page.tsx") {
  return readdirSync(path.join(root, "app", dir))
    .filter((slug) => existsSync(path.join(root, "app", dir, slug, page)))
    .sort()
}

function resolveImport(from: string, specifier: string) {
  const base = specifier.startsWith("@/")
    ? path.join(root, specifier.slice(2))
    : path.resolve(path.dirname(from), specifier)
  return ["", ".ts", ".tsx"]
    .map((extension) => `${base}${extension}`)
    .find((file) => /\.tsx?$/.test(file) && existsSync(file))
}

function reachableFiles(entry: string) {
  const files = new Set([entry])
  for (const file of files) {
    const source = readFileSync(file, "utf8")
    for (const [, specifier] of source.matchAll(
      /(?:from|import|import\()\s*"([@.][^"]+)"/g
    )) {
      const next = resolveImport(file, specifier)
      if (next) files.add(next)
    }
  }
  return [...files].map((file) => path.relative(root, file))
}

describe("generated routes", () => {
  it("has an example route for every component with titled examples", () => {
    const slugs = new Set(examples.map((example) => example.slug))
    expect(
      routeSlugs("docs/(generated)", "examples/[example]/page.tsx")
    ).toEqual([...slugs].sort())
  })

  it("has a translated route for every localized docs page", () => {
    expect(routeSlugs("[lang]/docs/(generated)")).toEqual(
      [...localizedDocsSlugs].sort()
    )
  })

  it("has both comparison routes for every comparison", () => {
    const slugs = getShadcnComparisons()
      .map((comparison) => comparison.slug)
      .sort()
    expect(routeSlugs("compare/shadcn-ui/(generated)")).toEqual(slugs)
    expect(routeSlugs("[lang]/compare/(generated)/shadcn-ui")).toEqual(slugs)
  })

  it("keeps every comparison in the sitemap", () => {
    expect(sitemapPaths).toEqual(
      expect.arrayContaining(
        getShadcnComparisons().map(({ slug }) => `/compare/shadcn-ui/${slug}`)
      )
    )
  })

  it("reaches one docs page from each route, so pages ship only their own demos", () => {
    const routes = [
      "app/docs/(generated)/button/examples/[example]/page.tsx",
      "app/[lang]/docs/(generated)/button/page.tsx",
      "app/compare/shadcn-ui/(generated)/button/page.tsx",
      "app/[lang]/compare/(generated)/shadcn-ui/button/page.tsx",
    ]
    for (const route of routes) {
      const files = reachableFiles(path.join(root, route))
      expect(files, route).not.toContain("lib/docs-pages.ts")
      expect(
        files.filter((file) => /^app\/docs\/[^/]+\/page\.tsx$/.test(file)),
        route
      ).toEqual(["app/docs/button/page.tsx"])
    }
  })
})
