"use client"

import Link from "@/components/site/link"
import { IconCheck } from "@tabler/icons-react"
import { cn } from "cn"

import { CheckoutButton, PayByCard } from "@/components/site/pricing-checkout"
import { buttonVariants } from "@/components/ui/button"
import {
  formatIndiaPrice,
  formatPrice,
  proPlans,
  refundDays,
  sale,
  type SalePlanId,
} from "@/lib/pro/pricing"
import { useIndiaVisitorOffer, useSaleActive } from "@/lib/pro/use-sale"

type PricingPlan = {
  id: "free" | SalePlanId
  name: string
  audience: string
  extends?: string
  features: string[]
  recommended?: boolean
}

function PlanPrice({ id }: { id: PricingPlan["id"] }) {
  const onSale = useSaleActive()
  const india = useIndiaVisitorOffer()
  const list = id === "free" ? 0 : proPlans[id].price
  const now = id !== "free" && onSale ? sale.prices[id] : list
  const upi = india && id !== "free"
  const reduced = !upi && now < list

  return (
    <p className="flex items-center gap-2.5 tabular-nums">
      <span className="marketing-heading">
        {upi ? formatIndiaPrice(id) : formatPrice(now)}
      </span>
      <span className="flex flex-col text-xs text-muted-foreground">
        {reduced ? (
          <s>
            <span className="sr-only">Was </span>
            {formatPrice(list)}
          </s>
        ) : (
          <span>{id === "free" ? "free" : "paid once"}</span>
        )}
        <span>
          {id === "free"
            ? "forever"
            : upi
              ? "GST included"
              : reduced
                ? `${sale.name} price`
                : "no subscription"}
        </span>
      </span>
    </p>
  )
}

function PlanCheck() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-control text-foreground"
    >
      <IconCheck className="size-3" stroke={3} />
    </span>
  )
}

function PlanNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex h-7 items-center justify-center text-xs text-muted-foreground">
      {children}
    </p>
  )
}

function PricingPlans({ plans }: { plans: PricingPlan[] }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan) => (
        <li
          key={plan.id}
          className={cn(
            "flex min-w-0 flex-col rounded-3xl p-6 forced-colors:border",
            plan.recommended && "bg-panel max-lg:order-first"
          )}
        >
          <h3 className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
            {plan.name}
            {plan.recommended ? (
              <span className="rounded-md bg-brand-soft px-1.5 py-0.5 text-xs font-medium tracking-normal text-brand-strong">
                Popular
              </span>
            ) : null}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{plan.audience}</p>
          <div className="mt-5">
            <PlanPrice id={plan.id} />
          </div>
          <div className="mt-5 flex flex-col gap-1">
            {plan.id === "free" ? (
              <>
                <Link
                  href="/docs/installation"
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "w-full"
                  )}
                >
                  Get started
                </Link>
                <PlanNote>No account needed</PlanNote>
              </>
            ) : (
              <>
                <CheckoutButton plan={plan.id} className="w-full" />
                <PayByCard plan={plan.id} className="w-full">
                  <PlanNote>{refundDays}-day refund</PlanNote>
                </PayByCard>
              </>
            )}
          </div>
          <div className="mt-6 flex flex-col gap-3 text-sm text-muted-foreground">
            {plan.extends ? <p>{plan.extends}</p> : null}
            <ul className="flex flex-col gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <PlanCheck />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  )
}

export { PlanCheck, PricingPlans, type PricingPlan }
