import { getRequestLocale } from "@/lib/i18n/request"
import { clampDescription } from "@/lib/metadata"

function markTranslated(text: string) {
  const { translated } = getRequestLocale()
  for (const form of [text, clampDescription(text)]) {
    translated.add(form.replace(/\s+/g, " ").trim())
  }
  return text
}

export { markTranslated }
