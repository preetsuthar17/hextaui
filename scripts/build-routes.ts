import fs from "node:fs"
import path from "node:path"

import { docsEntries } from "../lib/docs.ts"
import { isLocalizedPath } from "../lib/i18n/config.ts"
import { getShadcnComparisons } from "../lib/shadcn-compare.ts"

const appDir = path.resolve(import.meta.dirname, "../app")
const docsDir = path.join(appDir, "docs")

const examplesDir = path.join(docsDir, "(generated)")
const localizedDocsDir = path.join(appDir, "[lang]/docs/(generated)")
const compareDir = path.join(appDir, "compare/shadcn-ui/(generated)")
const localizedCompareDir = path.join(appDir, "[lang]/compare/(generated)")

function writeRoute(dir: string, route: string, source: string) {
  const file = path.join(dir, route, "page.tsx")
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, source)
}

function hasExamplePages(slug: string, source: string) {
  return [...source.matchAll(/<DocsExample\b([\s\S]*?)>\s*</g)].some(
    ([, attributes]) =>
      attributes.includes(`file="${slug}/`) && /\btitle=/.test(attributes)
  )
}

function exampleRoute(slug: string) {
  return `import Docs from "@/app/docs/${slug}/page"
import { createDocsExampleRoute } from "@/components/docs/docs-example-page"

const route = createDocsExampleRoute("${slug}", Docs)

export const dynamicParams = false
export const generateStaticParams = route.generateStaticParams
export const generateMetadata = route.generateMetadata
export default route.Page
`
}

function localizedDocsRoute(slug: string) {
  const entry = docsEntries.some((item) => item.slug === slug)
  return `import Docs, { metadata } from "@/app/docs/${slug}/page"
${entry ? `import { getDocsMetaDescription } from "@/lib/docs-metadata"\n` : ""}import { createLocalizedRoute } from "@/lib/i18n/localized-route"

const route = createLocalizedRoute({
  path: "/docs/${slug}",
  catalog: "docs/${slug}",
  getMetadata: ${
    entry
      ? `() => {
    const description = getDocsMetaDescription("${slug}")
    return {
      ...metadata,
      description,
      other: { ...metadata.other, "ai-summary": description },
    }
  }`
      : "() => metadata"
  },
  Page: Docs,
})

export const generateMetadata = route.generateMetadata
export default route.Page
`
}

function compareRoute(slug: string) {
  return `import Docs from "@/app/docs/${slug}/page"
import {
  getShadcnComparisonMetadata,
  ShadcnComparisonPage,
} from "@/components/site/shadcn-comparison-page"

export const generateMetadata = () => getShadcnComparisonMetadata("${slug}")

export default function Page() {
  return <ShadcnComparisonPage slug="${slug}" Docs={Docs} />
}
`
}

function localizedCompareRoute(slug: string) {
  return `import Page, {
  generateMetadata as getMetadata,
} from "@/app/compare/shadcn-ui/(generated)/${slug}/page"
import { createLocalizedRoute } from "@/lib/i18n/localized-route"

const route = createLocalizedRoute({
  path: "/compare/shadcn-ui/${slug}",
  catalog: "docs/${slug}",
  getMetadata,
  Page,
})

export const generateMetadata = route.generateMetadata
export default route.Page
`
}

for (const dir of [
  examplesDir,
  localizedDocsDir,
  compareDir,
  localizedCompareDir,
]) {
  fs.rmSync(dir, { recursive: true, force: true })
}

let count = 0

for (const slug of fs.readdirSync(docsDir)) {
  const file = path.join(docsDir, slug, "page.tsx")
  if (!fs.existsSync(file)) continue
  if (hasExamplePages(slug, fs.readFileSync(file, "utf8"))) {
    writeRoute(examplesDir, `${slug}/examples/[example]`, exampleRoute(slug))
    count += 1
  }
  if (isLocalizedPath(`/docs/${slug}`)) {
    writeRoute(localizedDocsDir, slug, localizedDocsRoute(slug))
    count += 1
  }
}

for (const { slug } of getShadcnComparisons()) {
  writeRoute(compareDir, slug, compareRoute(slug))
  writeRoute(
    localizedCompareDir,
    `shadcn-ui/${slug}`,
    localizedCompareRoute(slug)
  )
  count += 2
}

console.log(`routes: generated ${count} per-page route files`)
