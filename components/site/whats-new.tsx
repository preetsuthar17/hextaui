"use client"

import * as React from "react"

import { useConsent } from "@/components/site/cookie-consent"
import { useWhatsNewAllowed } from "@/lib/auth-client"
import { useSitePathname } from "@/lib/i18n/client"
import {
  allowsWhatsNew,
  readWhatsNewSeen,
  subscribeWhatsNewSeen,
  type WhatsNewItem,
} from "@/lib/whats-new"

const WhatsNewDialog = React.lazy(() =>
  import("@/components/site/whats-new-dialog").then((module) => ({
    default: module.WhatsNewDialog,
  }))
)

const readSeenOnServer = () => undefined

function WhatsNew({ item }: { item: WhatsNewItem }) {
  const pathname = useSitePathname()
  const { consent, open: consentOpen } = useConsent()
  const seen = React.useSyncExternalStore(
    subscribeWhatsNewSeen,
    readWhatsNewSeen,
    readSeenOnServer
  )
  const due =
    allowsWhatsNew(pathname) &&
    consent !== null &&
    !consentOpen &&
    seen !== undefined &&
    (seen === null || seen < item.id)
  const allowed = useWhatsNewAllowed(due)
  const open = due && allowed
  const [mounted, setMounted] = React.useState(false)
  if (open && !mounted) setMounted(true)

  if (!mounted) return null
  return (
    <React.Suspense fallback={null}>
      <WhatsNewDialog item={item} open={open} />
    </React.Suspense>
  )
}

export { WhatsNew }
