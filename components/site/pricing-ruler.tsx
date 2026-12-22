"use client"

import * as React from "react"
import Link from "@/components/site/link"
import { IconCheck } from "@tabler/icons-react"
import { cn } from "cn"

import { CheckoutButton, PayByCard } from "@/components/site/pricing-checkout"
import { buttonVariants } from "@/components/ui/button"
import { NumberFlow } from "@/components/ui/number-flow"
import {
  formatIndiaPrice,
  formatPrice,
  sale as saleConfig,
  proPlans,
  type SalePlanId,
} from "@/lib/pro/pricing"
import { useIndiaVisitorOffer, useSaleActive } from "@/lib/pro/use-sale"

type PricingPlanId = "free" | SalePlanId

type PricingPlan = {
  id: PricingPlanId
  name: string
  seats: string
  features: string[]
  recommended?: boolean
}

const rulerMax = 300
const rulerTicks = [0, 100, 200, 300]

function planPrice(id: PricingPlanId, onSale: boolean) {
  if (id === "free") return 0
  return onSale ? saleConfig.prices[id] : proPlans[id].price
}

function listPrice(id: PricingPlanId) {
  return id === "free" ? 0 : proPlans[id].price
}

const priceFormat = {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
} satisfies Intl.NumberFormatOptions

function cssVars(vars: Record<string, string>) {
  return (node: HTMLElement | null) => {
    if (!node) return
    for (const [key, value] of Object.entries(vars)) {
      node.style.setProperty(key, value)
    }
  }
}

function useInView<T extends HTMLElement>() {
  const ref = React.useRef<T | null>(null)
  const [seen, setSeen] = React.useState(false)

  React.useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return [ref, seen] as const
}

function FreePlanLink() {
  return (
    <Link
      href="/docs/installation"
      className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "w-full")}
    >
      Get started
    </Link>
  )
}

function PricingRuler({ plans }: { plans: PricingPlan[] }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  const [active, setActive] = React.useState<PricingPlanId | null>(null)
  const onSale = useSaleActive()
  const india = useIndiaVisitorOffer()
  const rows = plans.map((plan, index) => ({
    plan,
    index,
    now: planPrice(plan.id, onSale),
  }))
  const state = (id: PricingPlanId) => ({
    "data-active": active === id || undefined,
    "data-dim": (active !== null && active !== id) || undefined,
  })

  return (
    <div
      ref={ref}
      className="flex flex-col"
      data-run={seen || undefined}
      onPointerLeave={() => setActive(null)}
    >
      {india ? null : (
        <>
          <div className="pricing-ruler-scale" aria-hidden="true">
            <div className="pricing-ruler-track" />
            {rulerTicks.map((value) => (
              <span
                key={value}
                ref={cssVars({ "--p": String(value) })}
                className="pricing-ruler-tick"
                data-edge={
                  value === 0 ? "start" : value === rulerMax ? "end" : undefined
                }
              >
                ${value}
              </span>
            ))}
            {rows.map(({ plan, now }) => (
              <span
                key={plan.id}
                ref={cssVars({ "--p": String(now) })}
                className="pricing-ruler-pin"
                data-plan={plan.id}
                onPointerEnter={() => setActive(plan.id)}
                {...state(plan.id)}
              >
                <span className="pricing-ruler-pin-label">
                  <span className="text-muted-foreground">{plan.name}</span>
                  <NumberFlow
                    value={now}
                    prefix="$"
                    format={priceFormat}
                    duration={1100}
                    className="font-semibold tabular-nums"
                  />
                </span>
              </span>
            ))}
          </div>
          <svg
            className="pricing-ruler-links hidden lg:block"
            viewBox="0 0 100 64"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {rows.map(({ plan, index, now }) => {
              const from = (now / rulerMax) * 100
              const to = ((index + 0.5) / rows.length) * 100
              return (
                <path
                  key={plan.id}
                  className="pricing-ruler-link"
                  d={`M ${from} 0 C ${from} 34, ${to} 30, ${to} 64`}
                  vectorEffect="non-scaling-stroke"
                  {...state(plan.id)}
                />
              )
            })}
          </svg>
        </>
      )}
      <ul className="mt-10 grid gap-y-12 sm:grid-cols-3 sm:gap-x-8 lg:mt-0 lg:gap-x-0">
        {rows.map(({ plan, now }) => (
          <li
            key={plan.id}
            className={cn(
              "pricing-ruler-plan flex flex-col gap-5",
              plan.recommended && "max-sm:order-first"
            )}
            data-plan={plan.id}
            onPointerEnter={() => setActive(plan.id)}
            onFocus={() => setActive(plan.id)}
            onBlur={() => setActive(null)}
            {...state(plan.id)}
          >
            <div className="flex flex-col gap-1 lg:items-center lg:text-center">
              <h3 className="flex items-center gap-2 font-medium">
                {plan.name}
                {plan.recommended ? (
                  <span className="text-xs font-medium text-brand-strong">
                    Recommended
                  </span>
                ) : null}
              </h3>
              <p className="text-sm text-muted-foreground">{plan.seats}</p>
            </div>
            <div className="flex flex-col gap-1.5 lg:items-center">
              <p className="flex items-baseline gap-2 tabular-nums">
                <span className="marketing-number font-semibold">
                  {india && plan.id !== "free"
                    ? formatIndiaPrice(plan.id)
                    : formatPrice(now)}
                </span>
                {!india && now < listPrice(plan.id) ? (
                  <s className="text-muted-foreground">
                    <span className="sr-only">Was </span>
                    {formatPrice(listPrice(plan.id))}
                  </s>
                ) : null}
              </p>
              <p className="text-xs font-medium text-muted-foreground">
                {plan.id === "free"
                  ? "Free forever"
                  : india
                    ? "Paid once by UPI · GST included"
                    : now < listPrice(plan.id)
                      ? `Paid once · ${saleConfig.name} price`
                      : "Paid once"}
              </p>
            </div>
            <ul className="flex flex-col gap-2 border-t pt-5 text-sm">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-pretty"
                >
                  <IconCheck
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-1">
              {plan.id === "free" ? (
                <FreePlanLink />
              ) : (
                <div className="flex flex-col gap-1">
                  <CheckoutButton plan={plan.id} className="w-full" />
                  <PayByCard plan={plan.id} className="w-full" />
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { PricingRuler, type PricingPlan }
