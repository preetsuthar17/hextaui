"use client"

import { cn } from "cn"

import { useInAppBrowserGate } from "@/components/site/open-in-browser"
import { Button, buttonVariants } from "@/components/ui/button"
import { startCheckout } from "@/lib/auth-client"
import {
  formatIndiaPrice,
  formatPrice,
  proPlans,
  refundDays,
  salePlanIds,
  type SalePlanId,
} from "@/lib/pro/pricing"
import {
  useIndiaOfferActive,
  useIndiaVisitorOffer,
  usePlanOffer,
  usePlanPrice,
} from "@/lib/pro/use-sale"

function CheckoutButton({
  plan,
  className,
}: {
  plan: SalePlanId
  className?: string
}) {
  const { guard, dialog } = useInAppBrowserGate()
  const { price, upi } = usePlanOffer(plan)
  const primary = plan === "solo"

  return (
    <>
      <Button
        size="lg"
        variant={primary ? "default" : "outline"}
        className={className}
        feedback
        successLabel="Redirecting…"
        errorLabel="Try again"
        onClick={() => guard("checkout", () => startCheckout(plan, upi))}
      >
        {primary || upi
          ? `Get ${proPlans[plan].name} for ${price}`
          : `Get ${proPlans[plan].name}`}
      </Button>
      {dialog}
    </>
  )
}

function PayByCard({
  plan,
  className,
}: {
  plan: SalePlanId
  className?: string
}) {
  const india = useIndiaVisitorOffer()
  const price = formatPrice(usePlanPrice(plan))
  const { guard, dialog } = useInAppBrowserGate()

  if (!india) return null

  return (
    <>
      <Button
        size="sm"
        variant="ghost"
        className={className}
        feedback
        successLabel="Redirecting…"
        errorLabel="Try again"
        onClick={() => guard("checkout", () => startCheckout(plan))}
      >
        Or pay {price} by card
      </Button>
      {dialog}
    </>
  )
}

function IndiaPriceNote({ children }: { children: string }) {
  return useIndiaOfferActive() ? `${children} ` : null
}

function UpiActions({ className }: { className?: string }) {
  const { guard, dialog } = useInAppBrowserGate()
  const active = useIndiaOfferActive()
  const india = useIndiaVisitorOffer()

  if (!active || india) return null

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {salePlanIds.map((plan) => (
        <Button
          key={plan}
          size="sm"
          variant="outline"
          feedback
          successLabel="Redirecting…"
          errorLabel="Try again"
          onClick={() => guard("checkout", () => startCheckout(plan, true))}
        >
          {`${proPlans[plan].name}: ${formatIndiaPrice(plan)} by UPI`}
        </Button>
      ))}
      {dialog}
    </div>
  )
}

function PricingActions({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <div className="flex flex-wrap items-center gap-2">
        <CheckoutButton plan="solo" />
        <a
          href="#pricing-blocks"
          className={buttonVariants({ size: "lg", variant: "ghost" })}
        >
          See what’s included
        </a>
      </div>
      <p className="text-sm text-muted-foreground">
        One payment, no subscription. {refundDays}-day refund, no questions
        asked.
      </p>
    </div>
  )
}

export { CheckoutButton, IndiaPriceNote, PayByCard, PricingActions, UpiActions }
