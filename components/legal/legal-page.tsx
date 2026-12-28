import * as React from "react"
import Link from "@/components/site/link"

import { ArticlePage } from "@/components/site/article-page"
import {
  getSectionTitles,
  getSectionToc,
  sectionId,
} from "@/components/site/info-page"
import { JsonLd } from "@/components/site/json-ld"
import { siteContactEmail } from "@/lib/site"
import { pageJsonLd } from "@/lib/structured-data"
import { t } from "@/lib/i18n/rich"

const legalPages = [
  { href: "/legal/privacy", title: "Privacy Policy" },
  { href: "/legal/terms", title: "Terms of Service" },
  { href: "/legal/refunds", title: "Refund Policy" },
  { href: "/legal/license", title: "Pro License" },
]

const contactEmail = siteContactEmail

const linkClassName =
  "rounded-sm text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-150 outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-focus-ring motion-reduce:transition-none"

function LegalLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return href.startsWith("/") ? (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={linkClassName}>
      {children}
    </a>
  )
}

function ContactEmail() {
  return (
    <a href={`mailto:${contactEmail}`} className={linkClassName}>
      {contactEmail}
    </a>
  )
}

function LegalSection({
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
      {children}
    </section>
  )
}

function LegalPage({
  href,
  title,
  description,
  updated,
  children,
}: {
  href: string
  title: string
  description: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <ArticlePage
      title={title}
      lead={description}
      nav={
        <nav
          aria-label="Legal"
          className="-ms-2 no-scrollbar scroll-fade-x overflow-x-auto"
        >
          <ul className="flex gap-1">
            {legalPages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={page.href === href ? "page" : undefined}
                  className="flex h-8 items-center rounded-md px-2 text-sm font-medium whitespace-nowrap text-muted-foreground outline-none hover:bg-control hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden focus-visible:ring-inset aria-[current=page]:bg-control aria-[current=page]:text-foreground pointer-coarse:h-10"
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      }
      meta={
        <p className="text-sm text-muted-foreground">
          Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </p>
      }
      markdownHref={`${href}.md`}
      toc={getSectionToc(getSectionTitles(children, LegalSection))}
      footer={
        <JsonLd
          data={pageJsonLd({
            path: href,
            name: title,
            description: `${title} for HextaUI and HextaUI Pro.`,
            breadcrumbs: [{ name: title, path: href }],
          })}
        />
      }
    >
      {children}
    </ArticlePage>
  )
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date))
}

export {
  ContactEmail,
  contactEmail,
  LegalLink,
  LegalPage,
  legalPages,
  LegalSection,
}
