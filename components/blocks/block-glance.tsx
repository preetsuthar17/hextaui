import { DocsDetails } from "@/components/docs/docs-glance"
import { type Fact } from "@/components/site/fact-list"
import { getBlockStats } from "@/lib/block-facts"
import { getRequestLocale } from "@/lib/i18n/request"
import { t } from "@/lib/i18n/rich"
import { categoryTitle, proBlocks, type ProBlock } from "@/lib/pro/catalog"

function getBlockGlanceFacts(block: ProBlock): Fact[] {
  const stats = getBlockStats(block)
  const { locale } = getRequestLocale()

  return [
    { label: t("Category"), value: t(categoryTitle(block.category)) },
    { label: t("Components used"), value: stats.components },
    { label: t("Files"), value: stats.files },
    { label: t("Usage examples"), value: stats.usage },
    {
      label: t("Access"),
      value: block.free
        ? t("Free")
        : t("HextaUI Pro ({count} blocks)", { count: proBlocks.length }),
    },
    ...(stats.updated
      ? [
          {
            label: t("Source updated"),
            value: (
              <time dateTime={stats.updated}>
                {new Intl.DateTimeFormat(locale, {
                  dateStyle: "medium",
                  timeZone: "UTC",
                }).format(new Date(`${stats.updated}T00:00:00Z`))}
              </time>
            ),
          },
        ]
      : []),
  ]
}

function BlockGlance({ block }: { block: ProBlock }) {
  return <DocsDetails facts={getBlockGlanceFacts(block)} />
}

export { BlockGlance }
