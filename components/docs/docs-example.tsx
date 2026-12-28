import * as React from "react"
import { cn } from "cn"

import { DocsExampleCode } from "@/components/docs/docs-example-code"
import { DocsDeferredPreview } from "@/components/docs/docs-deferred-preview"
import { DocsSection } from "@/components/docs/docs-content"
import { getDocsExampleHref } from "@/lib/docs"
import { readDocsSource } from "@/lib/docs-source"
import { t } from "@/lib/i18n/rich"
import { highlight } from "@/lib/highlight"

function DocsPreview({
  className,
  deferred = false,
  children,
}: {
  className?: string
  deferred?: boolean
  children: React.ReactNode
}) {
  const previewClassName = cn(
    "flex min-h-72 min-w-0 items-center justify-center p-6 sm:p-10",
    className
  )

  if (deferred) {
    return (
      <DocsDeferredPreview className={previewClassName}>
        {children}
      </DocsDeferredPreview>
    )
  }

  return <div className={previewClassName}>{children}</div>
}

async function DocsExample({
  file,
  title,
  description,
  level = 3,
  previewClassName,
  children,
}: {
  file: string
  title?: string
  description?: React.ReactNode
  level?: 2 | 3
  previewClassName?: string
  children: React.ReactNode
}) {
  const code = (
    await readDocsSource(`components/examples/${file}.tsx`)
  ).trimEnd()
  const html = await highlight(code)

  const frame = (
    <div className="min-w-0 rounded-2xl bg-stage p-1 forced-colors:border">
      <div className="min-w-0 overflow-hidden rounded-xl bg-raised shadow-raised [--table-surface:color-mix(in_oklab,var(--card),var(--foreground)_var(--raised-mix))]">
        <DocsPreview className={previewClassName} deferred={Boolean(title)}>
          {children}
        </DocsPreview>
      </div>
      <DocsExampleCode
        html={html}
        defaultOpen={!title}
        href={title ? getDocsExampleHref(file) : undefined}
        title={title ? t(title) : undefined}
      />
    </div>
  )

  if (!title) {
    return <div className="mt-8">{frame}</div>
  }

  return (
    <DocsSection title={title} description={description} level={level}>
      {frame}
    </DocsSection>
  )
}

export { DocsExample, DocsPreview }
