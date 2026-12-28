import * as React from "react"

import { DocsComponentPage } from "@/components/docs/docs-component-page"
import { DocsSection } from "@/components/docs/docs-content"
import { DocsInstall } from "@/components/docs/docs-install"
import { DocsPage } from "@/components/docs/docs-page"
import { agentNotes } from "@/lib/agent-notes"
import { docsEntries, getDocsComponent, getDocsExampleHref } from "@/lib/docs"
import {
  getDocsExample,
  getDocsExamples,
  getExampleHeading,
  getExampleProps,
  getExampleSubject,
  getExampleText,
} from "@/lib/docs-examples"
import {
  docsCell,
  docsCodeCell,
  docsFence,
  docsHeading,
  docsTable,
  findDocsElement,
  getDocsExampleName,
  isElement,
  renderMarkdownBlocks,
  toArray,
} from "@/lib/docs-markdown"
import { readDocsSource } from "@/lib/docs-source"
import { absoluteUrl, siteName } from "@/lib/site"

type DocsPageModule = { default: () => React.ReactNode }

type DocsMarkdownSection = { title: string; markdown: string }

function loadDocsPage(slug: string): Promise<DocsPageModule> {
  return slug === ""
    ? import("../app/docs/page")
    : import(`../app/docs/${slug}/page`)
}

async function renderDocsPage(
  slug: string,
  options: { source: boolean; slug: string }
) {
  const { default: Page } = await loadDocsPage(slug)
  return renderMarkdownBlocks(await Page(), options)
}

function sectionTitle(node: React.ReactNode) {
  if (!isElement(node)) {
    return "Overview"
  }
  if (node.type === DocsSection) {
    return String(node.props.title)
  }
  if (node.type === DocsInstall) {
    return "Installation"
  }
  return "Overview"
}

async function getDocsSections(slug: string): Promise<DocsMarkdownSection[]> {
  const { default: Page } = await loadDocsPage(slug)
  const tree = await Page()
  const page =
    findDocsElement(tree, DocsComponentPage) ?? findDocsElement(tree, DocsPage)
  const sections: DocsMarkdownSection[] = []

  for (const child of toArray(page?.props.children as React.ReactNode)) {
    const markdown = (
      await renderMarkdownBlocks(child, {
        source: false,
        slug,
        exampleNames: true,
      })
    ).join("\n\n")
    if (!markdown) {
      continue
    }
    const title = sectionTitle(child)
    const previous = sections.at(-1)
    if (title === "Overview" && previous?.title === "Overview") {
      previous.markdown = `${previous.markdown}\n\n${markdown}`
    } else {
      sections.push({ title, markdown })
    }
  }

  return sections
}

async function getDocsMarkdown(slug: string, { source = true } = {}) {
  const output = await renderDocsPage(slug, { source, slug })

  if (source && docsEntries.some((item) => item.slug === slug)) {
    output.push(
      docsHeading(2, "Notes for AI assistants"),
      agentNotes.map((note) => `- ${note}`).join("\n"),
      `Every ${siteName} doc: ${absoluteUrl("/llms.txt")}`
    )
  }

  return `${output.join("\n\n")}\n`
}

async function getAllDocsExamples() {
  const pages = await Promise.all(
    docsEntries.map(async ({ slug }) =>
      getDocsExamples(slug, (await loadDocsPage(slug)).default)
    )
  )
  return pages.flat()
}

async function getDocsExampleMarkdown(slug: string, id: string) {
  const found = await getDocsExample(
    slug,
    id,
    (await loadDocsPage(slug)).default
  )
  if (!found) return null
  const { example, api, siblings } = found
  const component = getDocsComponent(slug)
  const href = getDocsExampleHref(example.file)
  const file = `components/examples/${example.file}.tsx`
  const source = await readDocsSource(file)
  const text = getExampleText(example)
  const parts = getExampleProps(api, source)
  const others = siblings.filter((item) => item.id !== id)

  return `${[
    docsHeading(
      1,
      getExampleHeading(getExampleSubject(component), example.title)
    ),
    ...(text ? [`> ${text}`] : []),
    `Component docs: ${absoluteUrl(`/docs/${slug}`)}`,
    docsHeading(2, "Add this example"),
    docsFence(
      `npx shadcn@latest add ${absoluteUrl(`/r/${getDocsExampleName(example.file)}.json`)}`,
      "bash"
    ),
    `This adds ${"`"}${file}${"`"} with the ${component.name} component and the HextaUI theme tokens.`,
    docsHeading(2, "Source"),
    docsFence(source, "tsx", file),
    ...(parts.length > 0
      ? [
          docsHeading(2, "Props in this example"),
          ...parts.flatMap((part) => [
            docsHeading(3, part.name),
            docsTable(
              ["Prop", "Type", "Default", "Description"],
              part.props.map((prop) => [
                docsCodeCell(prop.name),
                docsCodeCell(prop.type),
                docsCodeCell(prop.default),
                prop.description ? docsCell(prop.description) : "",
              ])
            ),
          ]),
        ]
      : []),
    ...(others.length > 0
      ? [
          docsHeading(2, `More ${component.name} examples`),
          others
            .map(
              (item) =>
                `- [${item.title}](${absoluteUrl(getDocsExampleHref(item.file))})`
            )
            .join("\n"),
        ]
      : []),
  ].join("\n\n")}\n`
}

export {
  getAllDocsExamples,
  getDocsExampleMarkdown,
  getDocsMarkdown,
  getDocsSections,
  loadDocsPage,
}
