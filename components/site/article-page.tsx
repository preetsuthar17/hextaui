import type * as React from "react"
import { IconArrowLeft, IconChevronRight } from "@tabler/icons-react"

import { DocsPageActions } from "@/components/docs/docs-page-actions"
import { DocsToc } from "@/components/docs/docs-toc"
import { CoverImage } from "@/components/site/cover-card"
import Link from "@/components/site/link"
import type { DocsTocItem } from "@/lib/docs"
import { t } from "@/lib/i18n/rich"

const backLinkClassName =
  "-ms-2 flex h-8 w-fit items-center gap-1.5 rounded-md px-2 text-sm font-medium text-muted-foreground outline-none hover:bg-control hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden pointer-coarse:h-10"

const tocLinkClassName =
  "block rounded-md px-2 py-1.5 text-sm text-muted-foreground outline-none hover:bg-control hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden data-nested:ps-5 pointer-coarse:py-2.5"

function ArticlePage({
  title,
  lead,
  back,
  nav,
  meta,
  markdownHref,
  coverPath,
  toc,
  footer,
  children,
}: {
  title: string
  lead: string
  back?: { href: string; label: string }
  nav?: React.ReactNode
  meta?: React.ReactNode
  markdownHref: string
  coverPath?: string
  toc: DocsTocItem[]
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto flex w-full max-w-260 flex-1 flex-col px-4 pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <article className="max-w-170 min-w-0">
          <header className="flex flex-col">
            {back ? (
              <Link href={back.href} className={backLinkClassName}>
                <IconArrowLeft
                  aria-hidden="true"
                  className="size-4 rtl:-scale-x-100"
                />
                {t(back.label)}
              </Link>
            ) : (
              nav
            )}
            <h1 className="mt-5 font-display text-3xl/tight font-semibold tracking-tight text-balance sm:text-4xl/tight">
              {t(title)}
            </h1>
            <p className="marketing-lede mt-4 text-pretty text-muted-foreground">
              {t(lead)}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              {meta}
              <DocsPageActions markdownHref={markdownHref} />
            </div>
          </header>
          {coverPath ? (
            <CoverImage path={coverPath} priority className="mt-8 aspect-5/2" />
          ) : null}
          <details className="group/toc mt-6 rounded-xl bg-panel lg:hidden">
            <summary className="flex h-11 cursor-pointer list-none items-center justify-between rounded-xl px-4 text-sm font-medium outline-none select-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden [&::-webkit-details-marker]:hidden">
              {t("On this page")}
              <IconChevronRight
                aria-hidden="true"
                className="size-4 text-muted-foreground transition-transform duration-150 ease-out-quint group-open/toc:rotate-90 motion-reduce:transition-none rtl:-scale-x-100"
              />
            </summary>
            <ul className="flex flex-col px-2 pb-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-nested={item.depth === 3 ? "" : undefined}
                    className={tocLinkClassName}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <div className="mt-10 flex flex-col *:first:mt-0">{children}</div>
        </article>
        <div className="hidden lg:block">
          <DocsToc items={toc} className="sticky top-20" />
        </div>
      </div>
      {footer}
    </main>
  )
}

export { ArticlePage }
