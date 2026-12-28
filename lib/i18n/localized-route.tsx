import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { isTranslatedLocale } from "@/lib/i18n/config"
import { localizeMetadata } from "@/lib/i18n/metadata"
import { setRequestLocale } from "@/lib/i18n/request"

function createLocalizedRoute({
  path,
  catalog,
  getMetadata,
  Page,
}: {
  path: string
  catalog: string
  getMetadata: () => Metadata
  Page: () => React.ReactNode | Promise<React.ReactNode>
}) {
  type Props = { params: Promise<{ lang: string }> }

  return {
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const { lang } = await params
      if (!isTranslatedLocale(lang)) return {}
      setRequestLocale(lang, catalog)
      return localizeMetadata(getMetadata(), path)
    },
    Page: async ({ params }: Props) => {
      const { lang } = await params
      if (!isTranslatedLocale(lang)) notFound()
      setRequestLocale(lang, catalog)
      return <Page />
    },
  }
}

export { createLocalizedRoute }
