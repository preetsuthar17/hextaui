import type { Metadata } from "next"
import { IconChevronRight } from "@tabler/icons-react"

import Link from "@/components/site/link"
import { CatalogBody, CatalogHeader } from "@/components/site/catalog-header"
import { ComponentCatalog } from "@/components/site/component-catalog"
import { JsonLd } from "@/components/site/json-ld"
import {
  getComponentCategory,
  getComponentCategoryHref,
} from "@/lib/component-categories"
import {
  docsCategories,
  docsCategoryNames,
  docsComponents as components,
} from "@/lib/docs"
import { T, t } from "@/lib/i18n/rich"
import { clampDescription, pageMetadata } from "@/lib/metadata"
import { pageJsonLd } from "@/lib/structured-data"

const title = "React UI components for shadcn/ui"

const description = `${components.length} free, open-source React components for shadcn/ui on Base UI and Tailwind CSS, from inputs and dialogs to data tables, date pickers and chat. Live previews of each.`

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/components",
  aiSummary: `The catalog of all ${components.length} free HextaUI components, grouped into categories, each linking to its docs page with installation, examples and API reference.`,
})

const categoryLinkClassName =
  "inline-flex h-8 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap bg-control text-control-muted inset-ring-(length:--hairline) inset-ring-control-edge transition-colors duration-150 ease-out-cubic outline-none hover:bg-control-hover hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:ring-inset focus-visible:outline-hidden motion-reduce:transition-none forced-colors:border"

export default function Page() {
  return (
    <main className="flex flex-1 flex-col">
      <JsonLd
        data={pageJsonLd({
          path: "/components",
          name: title,
          description: clampDescription(description),
          breadcrumbs: [{ name: "Components", path: "/components" }],
          type: "CollectionPage",
          items: components.map((component) => ({
            name: component.name,
            path: `/docs/${component.slug}`,
          })),
        })}
      />
      <CatalogHeader
        title={t("Components")}
        lede={
          <p>
            <T>
              {components.length} components. Open one to see every state live.
            </T>
          </p>
        }
      >
        <nav
          aria-label={t("Browse by category")}
          className="mt-8 no-scrollbar scroll-fade-x overflow-x-auto"
        >
          <ul className="flex gap-1.5">
            {docsCategories.map((category) => (
              <li key={category}>
                <a href={`#${category}`} className={categoryLinkClassName}>
                  {t(docsCategoryNames[category])}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </CatalogHeader>
      <CatalogBody className="flex flex-col gap-16">
        {docsCategories.map((category) => (
          <section key={category} aria-labelledby={category}>
            <h2
              id={category}
              className="mb-5 scroll-mt-20 font-display text-xl font-semibold tracking-tight"
            >
              {getComponentCategory(category) ? (
                <Link
                  href={getComponentCategoryHref(category)}
                  className="group/category inline-flex items-center gap-1 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden"
                >
                  {t(docsCategoryNames[category])}
                  <IconChevronRight
                    aria-hidden="true"
                    className="size-5 text-muted-foreground group-hover/category:text-foreground rtl:-scale-x-100"
                  />
                </Link>
              ) : (
                t(docsCategoryNames[category])
              )}
            </h2>
            <ComponentCatalog
              components={components.filter(
                (component) => component.category === category
              )}
            />
          </section>
        ))}
      </CatalogBody>
    </main>
  )
}
