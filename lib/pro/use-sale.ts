"use client"

import * as React from "react"

import {
  formatIndiaPrice,
  formatPrice,
  indiaOffer,
  isIndiaOfferActive,
  isSaleActive,
  proPlans,
  sale,
  type SalePlanId,
} from "@/lib/pro/pricing"

const builtAt = Date.parse(process.env.NEXT_PUBLIC_BUILT_AT ?? "")

const indiaTimeZones = ["Asia/Kolkata", "Asia/Calcutta"]

function subscribeUntil(endsAt: string) {
  return (onChange: () => void) => {
    const left = Date.parse(endsAt) - Date.now()
    if (left <= 0 || left > 2 ** 31 - 1) return () => {}
    const timer = setTimeout(onChange, left + 1000)
    return () => clearTimeout(timer)
  }
}

const subscribeSale = subscribeUntil(sale.endsAt)
const subscribeIndiaOffer = subscribeUntil(indiaOffer.endsAt)

function atBuild(isActive: (now?: number) => boolean) {
  return Number.isNaN(builtAt) ? isActive() : isActive(builtAt)
}

function useSaleActive() {
  return React.useSyncExternalStore(
    subscribeSale,
    () => isSaleActive(),
    () => atBuild(isSaleActive)
  )
}

function useIndiaOfferActive() {
  return React.useSyncExternalStore(
    subscribeIndiaOffer,
    () => isIndiaOfferActive(),
    () => atBuild(isIndiaOfferActive)
  )
}

function isIndiaVisitor() {
  return indiaTimeZones.includes(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  )
}

function useIndiaVisitorOffer() {
  return React.useSyncExternalStore(
    subscribeIndiaOffer,
    () => isIndiaOfferActive() && isIndiaVisitor(),
    () => false
  )
}

function usePlanPrice(plan: SalePlanId) {
  return useSaleActive() ? sale.prices[plan] : proPlans[plan].price
}

function usePlanOffer(plan: SalePlanId) {
  const upi = useIndiaVisitorOffer()
  const price = formatPrice(usePlanPrice(plan))
  return { price: upi ? formatIndiaPrice(plan) : price, upi }
}

export {
  indiaTimeZones,
  useIndiaOfferActive,
  useIndiaVisitorOffer,
  usePlanOffer,
  usePlanPrice,
  useSaleActive,
}
