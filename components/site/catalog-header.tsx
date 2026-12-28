import * as React from "react"
import { cn } from "cn"

function CatalogFrame({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="frame-width">
      <div className={cn("mx-auto w-full max-w-252", className)}>
        {children}
      </div>
    </div>
  )
}

function CatalogHeader({
  breadcrumbs,
  title,
  lede,
  children,
}: {
  breadcrumbs?: React.ReactNode
  title: React.ReactNode
  lede?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <CatalogFrame className="pt-12 pb-8 sm:pt-16">
      {breadcrumbs ? <div className="mb-6">{breadcrumbs}</div> : null}
      <header className="flex max-w-2xl flex-col items-start">
        <h1 className="marketing-heading text-balance">{title}</h1>
        {lede ? (
          <div className="marketing-lede mt-3 flex max-w-xl flex-col gap-3 text-pretty text-muted-foreground">
            {lede}
          </div>
        ) : null}
      </header>
      {children}
    </CatalogFrame>
  )
}

function CatalogBody({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <CatalogFrame className={cn("pb-16 sm:pb-24", className)}>
      {children}
    </CatalogFrame>
  )
}

export { CatalogBody, CatalogFrame, CatalogHeader }
