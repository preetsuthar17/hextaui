"use client"

import * as React from "react"
import NextLink from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { getPathLocale, localizeHref } from "@/lib/i18n/config"

function Link({
  href,
  prefetch,
  onPointerEnter,
  onPointerDown,
  onFocus,
  ...props
}: React.ComponentProps<typeof NextLink>) {
  const router = useRouter()
  const locale = getPathLocale(usePathname() ?? "/")
  const target = typeof href === "string" ? localizeHref(href, locale) : href

  function prefetchOnIntent() {
    if (prefetch !== undefined) return
    if (typeof target === "string" && target.startsWith("/")) {
      router.prefetch(target)
    }
  }

  return (
    <NextLink
      href={target}
      prefetch={prefetch === undefined ? false : prefetch}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        prefetchOnIntent()
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        prefetchOnIntent()
      }}
      onFocus={(event) => {
        onFocus?.(event)
        prefetchOnIntent()
      }}
      {...props}
    />
  )
}

export default Link
