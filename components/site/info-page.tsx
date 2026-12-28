import * as React from "react"

import { ArticlePage } from "@/components/site/article-page"
import { JsonLd } from "@/components/site/json-ld"
import { t } from "@/lib/i18n/rich"
import { pageJsonLd, type Crumb } from "@/lib/structured-data"

function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function InfoSection({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  const id = sectionId(title)

  return (
    <section aria-labelledby={id} className="mt-12">
      <h2
        id={id}
        className="scroll-mt-20 font-display text-xl font-semibold tracking-tight text-balance"
      >
        {t(title)}
      </h2>
      <div className="mt-4 flex min-w-0 flex-col *:first:mt-0 [&>p]:max-w-170 [&>ul]:max-w-170">
        {children}
      </div>
    </section>
  )
}

function getSectionToc(sections: string[]) {
  return sections.map((section) => ({
    id: sectionId(section),
    title: t(section),
  }))
}

function getSectionTitles(
  children: React.ReactNode,
  Section: React.ElementType = InfoSection
) {
  return React.Children.toArray(children).flatMap((child) =>
    React.isValidElement<{ title: string }>(child) && child.type === Section
      ? [child.props.title]
      : []
  )
}

function InfoPage({
  title,
  lead,
  back,
  path,
  cover = false,
  sections,
  meta,
  footer,
  breadcrumbs,
  pageType,
  items,
  structuredData,
  children,
}: {
  title: string
  lead: string
  back?: { href: string; label: string }
  path?: string
  cover?: boolean
  sections?: string[]
  meta?: React.ReactNode
  footer?: React.ReactNode
  breadcrumbs?: Crumb[]
  pageType?: "WebPage" | "AboutPage" | "ContactPage"
  items?: Crumb[]
  structuredData?: object[]
  children: React.ReactNode
}) {
  const jsonLd = breadcrumbs?.length ? (
    <JsonLd
      data={pageJsonLd({
        path: breadcrumbs[breadcrumbs.length - 1].path,
        name: title,
        description: lead,
        breadcrumbs,
        type: pageType,
        items,
        extra: structuredData,
      })}
    />
  ) : null

  if (back && path) {
    return (
      <ArticlePage
        title={title}
        lead={lead}
        back={back}
        meta={meta}
        markdownHref={`${path}.md`}
        coverPath={cover ? path : undefined}
        toc={getSectionToc(sections ?? getSectionTitles(children))}
        footer={
          <>
            {footer}
            {jsonLd}
          </>
        }
      >
        {children}
      </ArticlePage>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-260 flex-1 flex-col px-4 pt-12 pb-20 sm:pt-16 sm:pb-28">
      <header>
        <h1 className="marketing-heading max-w-3xl text-balance">{t(title)}</h1>
        <p className="marketing-lede mt-3 max-w-2xl text-pretty text-muted-foreground">
          {t(lead)}
        </p>
      </header>
      <div className="mt-10 flex flex-col *:first:mt-0">{children}</div>
      {jsonLd}
    </main>
  )
}

export { getSectionTitles, getSectionToc, InfoPage, InfoSection, sectionId }
