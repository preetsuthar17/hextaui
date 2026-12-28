"use client"

import { cn } from "cn"

import { useInAppBrowserGate } from "@/components/site/open-in-browser"
import { Button } from "@/components/ui/button"
import { startCheckout } from "@/lib/auth-client"
import {
  formatIndiaPrice,
  formatPrice,
  proPlans,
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
  children,
}: {
  plan: SalePlanId
  className?: string
  children?: React.ReactNode
}) {
  const india = useIndiaVisitorOffer()
  const price = formatPrice(usePlanPrice(plan))
  const { guard, dialog } = useInAppBrowserGate()

  if (!india) return children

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
  const active = useIndiaOfferActive()
  const india = useIndiaVisitorOffer()

  return active && !india ? `${children} ` : null
}

function UpiActions({ className }: { className?: string }) {
  const { guard, dialog } = useInAppBrowserGate()
  const active = useIndiaOfferActive()
  const india = useIndiaVisitorOffer()

  if (!active || india) return null

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-2",
        className
      )}
    >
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

export { CheckoutButton, IndiaPriceNote, PayByCard, UpiActions }
