"use client"

import { useInAppBrowserGate } from "@/components/site/open-in-browser"
import { Button } from "@/components/ui/button"
import { startCheckout } from "@/lib/auth-client"
import { proPlans, type SalePlanId } from "@/lib/pro/pricing"
import { usePlanOffer } from "@/lib/pro/use-sale"

function CheckoutButton({
  plan,
  className,
}: {
  plan: SalePlanId
  className?: string
}) {
  const { guard, dialog } = useInAppBrowserGate()
  const { price } = usePlanOffer(plan)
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
        onClick={() => guard("checkout", () => startCheckout(plan))}
      >
        {primary
          ? `Get ${proPlans[plan].name} for ${price}`
          : `Get ${proPlans[plan].name}`}
      </Button>
      {dialog}
    </>
  )
}

export { CheckoutButton }
