"use client"

import * as React from "react"
import { IconArrowUpRight, IconChevronRight } from "@tabler/icons-react"

import { DocsCopyButton } from "@/components/docs/docs-copy-button"
import { Button } from "@/components/ui/button"
import { useChrome } from "@/lib/i18n/chrome"

function DocsExampleCode({
  html,
  defaultOpen = false,
  href,
  title,
}: {
  html: string
  defaultOpen?: boolean
  href?: string
  title?: string
}) {
  const c = useChrome()
  const codeRef = React.useRef<HTMLDivElement>(null)

  return (
    <div className="relative min-w-0">
      <details open={defaultOpen} className="group/example-code">
        <summary className="m-1 flex h-7 w-fit cursor-pointer list-none items-center gap-1 rounded-md ps-1.5 pe-2.5 text-sm font-medium text-muted-foreground transition-colors duration-150 outline-none select-none hover:bg-control hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden motion-reduce:transition-none pointer-coarse:h-9 [&::-webkit-details-marker]:hidden">
          <IconChevronRight
            aria-hidden="true"
            className="size-4 transition-transform duration-150 ease-out-quint group-open/example-code:rotate-90 motion-reduce:transition-none rtl:-scale-x-100"
          />
          {c("Code")}
          {title ? <span className="sr-only">: {title}</span> : null}
        </summary>
        <div
          ref={codeRef}
          className="max-h-96 overflow-y-auto rounded-xl bg-raised shadow-raised [--shiki-surface:transparent]"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </details>
      <div className="absolute end-1 top-1 flex items-center gap-1">
        <DocsCopyButton
          value={() => codeRef.current?.textContent ?? ""}
          label={c("Copy code")}
        />
        {href ? (
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`${c("Open example")}: ${title}`}
            title={c("Open example")}
            nativeButton={false}
            render={<a href={href} />}
          >
            <IconArrowUpRight className="rtl:-scale-x-100" />
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { DocsExampleCode }
