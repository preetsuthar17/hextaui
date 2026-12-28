import { notFound } from "next/navigation"

import { DocsShell } from "@/components/docs/docs-shell"
import { docsSidebar } from "@/lib/docs"
import { isTranslatedLocale } from "@/lib/i18n/config"
import { setRequestLocale } from "@/lib/i18n/request"
import { withNewEntries } from "@/lib/new-entries"
import { t } from "@/lib/i18n/rich"

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[lang]/docs">) {
  const { lang } = await params
  if (!isTranslatedLocale(lang)) notFound()
  setRequestLocale(lang)

  const sections = withNewEntries(docsSidebar).map((section) => ({
    ...section,
    title: t(section.title),
    badge: section.badge ? t(section.badge) : undefined,
    items: section.items.map((item) => ({ ...item, title: t(item.title) })),
  }))

  return <DocsShell sections={sections}>{children}</DocsShell>
}
