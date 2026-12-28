"use client"

import * as React from "react"
import Link from "@/components/site/link"
import { useRouter } from "next/navigation"
import { cn } from "cn"

function CatalogCard({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      className={cn(
        "relative flex min-w-0 flex-col rounded-2xl bg-panel p-1 hover:bg-control has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-focus-ring forced-colors:border",
        className
      )}
      {...props}
    />
  )
}

function CatalogCardPreview({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl bg-background shadow-raised",
        className
      )}
      {...props}
    />
  )
}

function IntentLink({
  href,
  onPointerEnter,
  onFocus,
  ...props
}: React.ComponentProps<typeof Link> & { href: string }) {
  const router = useRouter()

  return (
    <Link
      href={href}
      prefetch={false}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        router.prefetch(href)
      }}
      onFocus={(event) => {
        onFocus?.(event)
        router.prefetch(href)
      }}
      {...props}
    />
  )
}

function CatalogCardLink({
  className,
  children,
  ...props
}: React.ComponentProps<typeof IntentLink>) {
  return (
    <IntentLink
      className={cn(
        "flex items-center px-3 py-2.5 text-sm font-medium outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-hidden",
        className
      )}
      {...props}
    >
      {children}
    </IntentLink>
  )
}

function CatalogGrid({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}
      {...props}
    />
  )
}

export { CatalogCard, CatalogCardLink, CatalogCardPreview, CatalogGrid }
