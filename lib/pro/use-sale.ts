"use client"

import * as React from "react"

import {
  formatPrice,
  isSaleActive,
  proPlans,
  sale,
  type SalePlanId,
} from "@/lib/pro/pricing"

const builtAt = Date.parse(process.env.NEXT_PUBLIC_BUILT_AT ?? "")

function subscribeUntil(endsAt: string) {
  return (onChange: () => void) => {
    const left = Date.parse(endsAt) - Date.now()
    if (left <= 0 || left > 2 ** 31 - 1) return () => {}
    const timer = setTimeout(onChange, left + 1000)
    return () => clearTimeout(timer)
  }
}

const subscribeSale = subscribeUntil(sale.endsAt)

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

function usePlanPrice(plan: SalePlanId) {
  return useSaleActive() ? sale.prices[plan] : proPlans[plan].price
}

function usePlanOffer(plan: SalePlanId) {
  return { price: formatPrice(usePlanPrice(plan)) }
}

export { usePlanOffer, usePlanPrice, useSaleActive }
