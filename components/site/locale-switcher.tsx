"use client"

import { useLocale, useSitePathname } from "@/lib/i18n/client"
import {
  isLocalizedPath,
  localeNames,
  locales,
  localizeHref,
} from "@/lib/i18n/config"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const items = locales.map((locale) => ({
  value: locale,
  label: localeNames[locale],
}))

function LocaleSwitcher() {
  const current = useLocale()
  const pathname = useSitePathname()
  const path = isLocalizedPath(pathname) ? pathname : "/"

  return (
    <Select
      items={items}
      value={current}
      modal={false}
      onValueChange={(locale) => {
        if (locale && locale !== current)
          window.location.assign(localizeHref(path, locale))
      }}
    >
      <SelectTrigger size="sm" aria-label="Language">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" side="top" alignItemWithTrigger={false}>
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value} lang={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export { LocaleSwitcher }
