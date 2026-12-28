import * as React from "react"

import { DocsCode, DocsSection } from "@/components/docs/docs-content"
import { factLinkClassName, type Fact } from "@/components/site/fact-list"
import Link from "@/components/site/link"
import {
  componentCategories,
  getComponentCategoryHref,
} from "@/lib/component-categories"
import { getDocsComponent } from "@/lib/docs"
import { getDocsKind } from "@/lib/docs-metadata"
import { getEntryStats } from "@/lib/entry-stats"
import { getRequestLocale } from "@/lib/i18n/request"
import { t } from "@/lib/i18n/rich"
import {
  getShadcnComparisonHref,
  getShadcnComparisons,
} from "@/lib/shadcn-compare"

const internalDependencies = new Set(["cn"])

function getDocsFacts(slug: string): Fact[] {
  const entry = getDocsComponent(slug)
  const stats = getEntryStats(slug)
  const kind = getDocsKind(slug)
  const { locale } = getRequestLocale()
  const category = componentCategories.find(
    (item) => item.slug === entry.category
  )
  const compared =
    kind === "component" &&
    getShadcnComparisons().some((item) => item.slug === slug)
  const dependencies = stats.dependencies.filter(
    (name) => !internalDependencies.has(name)
  )

  return [
    ...(category
      ? [
          {
            label: "Category",
            value: (
              <Link
                href={getComponentCategoryHref(category.slug)}
                className={factLinkClassName}
              >
                {t(category.name)}
              </Link>
            ),
          },
        ]
      : []),
    ...(stats.parts ? [{ label: "Parts", value: stats.parts }] : []),
    { label: "Examples", value: stats.examples },
    ...(stats.updated
      ? [
          {
            label: "Updated",
            value: (
              <time dateTime={stats.updated}>
                {new Intl.DateTimeFormat(locale, {
                  dateStyle: "medium",
                  timeZone: "UTC",
                }).format(new Date(`${stats.updated}T00:00:00Z`))}
              </time>
            ),
          },
        ]
      : []),
    ...(dependencies.length
      ? [
          {
            label: "Dependencies",
            value: (
              <ul className="flex flex-wrap gap-1.5">
                {dependencies.map((name) => (
                  <li key={name}>
                    <DocsCode>{name}</DocsCode>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    ...(compared
      ? [
          {
            label: "Compare",
            value: (
              <Link
                href={getShadcnComparisonHref(slug)}
                className={factLinkClassName}
              >
                {t("vs shadcn/ui")}
              </Link>
            ),
          },
        ]
      : []),
  ]
}

function DocsDetails({ facts }: { facts: Fact[] }) {
  return (
    <DocsSection title="Details" id="component-details">
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-8 gap-y-2.5 text-sm">
        {facts.map((fact) => (
          <React.Fragment key={fact.label}>
            <dt className="text-muted-foreground">{fact.label}</dt>
            <dd className="min-w-0 tabular-nums">{fact.value}</dd>
          </React.Fragment>
        ))}
      </dl>
    </DocsSection>
  )
}

function DocsGlance({ slug }: { slug: string }) {
  return (
    <DocsDetails
      facts={getDocsFacts(slug).map((fact) => ({
        ...fact,
        label: t(fact.label),
      }))}
    />
  )
}

export { DocsDetails, DocsGlance }
