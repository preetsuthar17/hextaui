"use client"

import * as React from "react"
import { IconChevronRight } from "@tabler/icons-react"
import { cn } from "cn"

import Link from "@/components/site/link"

import { NewDot } from "@/components/site/new-dot"
import type { DocsNavItem, DocsNavSection } from "@/lib/docs"
import { useSitePathname } from "@/lib/i18n/client"

const menuButtonClassName =
  "peer/menu-button group/menu-button flex h-7 w-full min-w-0 items-center gap-2 overflow-hidden rounded-md px-2 text-start text-sm inset-ring-(length:--hairline) inset-ring-transparent outline-none hover:bg-panel hover:text-sidebar-accent-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:inset-ring-sidebar-ring focus-visible:outline-hidden active:text-sidebar-accent-foreground pointer-coarse:h-10 forced-colors:border data-active:bg-control data-active:font-medium data-active:text-sidebar-accent-foreground forced-colors:data-active:outline-2 forced-colors:data-active:-outline-offset-2 forced-colors:data-active:outline-solid [&>span:first-child]:truncate"

const groupLabelClassName =
  "flex h-7 min-w-0 shrink-0 items-center gap-1.5 rounded-md px-2 text-start text-xs font-medium whitespace-nowrap text-muted-foreground"

function DocsNavItems({
  items,
  pathname,
  onNavigate,
}: {
  items: DocsNavItem[]
  pathname: string
  onNavigate?: () => void
}) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      className="flex w-full min-w-0 flex-col text-sm"
    >
      {items.map((item) => {
        const active = pathname === item.href
        return (
          <li
            key={item.href}
            data-slot="sidebar-menu-item"
            data-sidebar="menu-item"
            className="group/menu-item relative min-w-0"
          >
            <Link
              href={item.href}
              onNavigate={onNavigate}
              aria-current={active ? "page" : undefined}
              data-slot="sidebar-menu-button"
              data-sidebar="menu-button"
              data-size="default"
              data-active={active ? "" : undefined}
              className={menuButtonClassName}
            >
              <span>{item.title}</span>
              <NewDot until={item.newUntil} />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function DocsNavBadge({ children }: { children: React.ReactNode }) {
  return (
    <span
      data-slot="sidebar-group-badge"
      className="rounded-sm bg-control px-1.5 text-xs/4 font-medium text-control-muted"
    >
      {children}
    </span>
  )
}

function DocsNavDisclosure({
  section,
  pathname,
  onNavigate,
}: {
  section: DocsNavSection
  pathname: string
  onNavigate?: () => void
}) {
  const current = section.items.some((item) => item.href === pathname)
  const [wasCurrent, setWasCurrent] = React.useState(current)
  const [open, setOpen] = React.useState(current)

  if (current !== wasCurrent) {
    setWasCurrent(current)
    if (current) {
      setOpen(true)
    }
  }

  return (
    <details
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      data-slot="sidebar-group"
      data-sidebar="group"
      className="group/docs-group min-w-0 px-2"
    >
      <summary
        className={cn(
          groupLabelClassName,
          "cursor-pointer list-none transition-colors duration-150 outline-none select-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden motion-reduce:transition-none pointer-coarse:h-10 [&::-webkit-details-marker]:hidden"
        )}
      >
        {section.title}
        {section.badge ? <DocsNavBadge>{section.badge}</DocsNavBadge> : null}
        <IconChevronRight
          aria-hidden="true"
          className="ms-auto size-3.5 shrink-0 transition-transform duration-150 ease-out-quint group-open/docs-group:rotate-90 motion-reduce:transition-none rtl:-scale-x-100"
        />
      </summary>
      <DocsNavItems
        items={section.items}
        pathname={pathname}
        onNavigate={onNavigate}
      />
    </details>
  )
}

function DocsNav({
  sections,
  onNavigate,
  className,
}: {
  sections: DocsNavSection[]
  onNavigate?: () => void
  className?: string
}) {
  const pathname = useSitePathname()
  const navRef = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    navRef.current
      ?.querySelector<HTMLElement>("[data-active]")
      ?.scrollIntoView?.({ block: "nearest" })
  }, [])

  return (
    <nav
      ref={navRef}
      aria-label="Docs"
      className={cn("flex flex-col gap-4", className)}
    >
      {sections.map((section) =>
        section.collapsed ? (
          <DocsNavDisclosure
            key={section.title}
            section={section}
            pathname={pathname}
            onNavigate={onNavigate}
          />
        ) : (
          <div
            key={section.title}
            data-slot="sidebar-group"
            data-sidebar="group"
            className="flex w-full min-w-0 flex-col px-2"
          >
            <div
              data-slot="sidebar-group-label"
              data-sidebar="group-label"
              className={groupLabelClassName}
            >
              {section.title}
            </div>
            <DocsNavItems
              items={section.items}
              pathname={pathname}
              onNavigate={onNavigate}
            />
          </div>
        )
      )}
    </nav>
  )
}

export { DocsNav }
