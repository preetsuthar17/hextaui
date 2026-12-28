import * as React from "react"
import { cn } from "cn"

import Link from "@/components/site/link"
import { coverHeight, coverWidth, getCoverHref } from "@/lib/cover"

function CoverImage({
  path,
  priority = false,
  className,
}: {
  path: string
  priority?: boolean
  className?: string
}) {
  return (
    <img
      src={getCoverHref(path)}
      alt=""
      width={coverWidth}
      height={coverHeight}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("block h-auto w-full rounded-xl object-cover", className)}
    />
  )
}

function CoverCard({
  href,
  title,
  meta,
  description,
  level = 2,
  featured = false,
}: {
  href: string
  title: React.ReactNode
  meta?: React.ReactNode
  description?: React.ReactNode
  level?: 2 | 3
  featured?: boolean
}) {
  const Heading = level === 2 ? "h2" : "h3"

  return (
    <article
      data-featured={featured ? "" : undefined}
      className="group/cover relative flex h-full flex-col rounded-2xl bg-panel p-1 hover:bg-control has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-focus-ring data-featured:md:grid data-featured:md:grid-cols-2 forced-colors:border"
    >
      <CoverImage path={href} priority={featured} className="shadow-raised" />
      <div className="flex flex-1 flex-col gap-2 px-3 pt-3 pb-4 group-data-featured/cover:md:justify-center group-data-featured/cover:md:gap-3 group-data-featured/cover:md:px-8">
        <Heading className="font-medium text-pretty group-data-featured/cover:font-display group-data-featured/cover:text-2xl/tight group-data-featured/cover:font-semibold group-data-featured/cover:tracking-tight">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 focus-visible:outline-hidden"
          >
            {title}
          </Link>
        </Heading>
        {description ? (
          <p className="text-sm/6 text-pretty text-muted-foreground">
            {description}
          </p>
        ) : null}
        {meta ? (
          <div className="mt-auto pt-1 text-sm text-muted-foreground group-data-featured/cover:md:mt-0">
            {meta}
          </div>
        ) : null}
      </div>
    </article>
  )
}

function CoverGrid({ children }: { children: React.ReactNode }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {React.Children.map(children, (child) => (
        <li className="min-w-0">{child}</li>
      ))}
    </ul>
  )
}

export { CoverCard, CoverGrid, CoverImage }
