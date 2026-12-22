import type { Payment } from "dodopayments/resources/payments"

import type { ProPlanId } from "@/lib/pro/pricing"
import { majorAmount } from "@/lib/purchase-tracking"
import { umamiOrigin, umamiWebsiteId } from "@/lib/umami"

const browserAgent =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36"

function visitorHeaders({ metadata }: Payment): Record<string, string> | null {
  const { visit_ip: ip, visit_ua: userAgent } = metadata
  return typeof ip === "string" && typeof userAgent === "string"
    ? { "x-visitor-ip": ip, "user-agent": userAgent }
    : null
}

async function postEvent(body: string, visitor: Record<string, string>) {
  const response = await fetch(new URL("/api/send", umamiOrigin), {
    method: "POST",
    headers: { "content-type": "application/json", ...visitor },
    body,
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) throw new Error(`Umami answered ${response.status}`)
  const result = (await response.json()) as { beep?: string }
  return !result.beep
}

async function sendPaymentEvent(payment: Payment, plan: ProPlanId) {
  const currency = payment.settlement_currency
  const body = JSON.stringify({
    type: "event",
    payload: {
      website: umamiWebsiteId,
      hostname: "hextaui.com",
      url: "/pricing",
      name: "payment",
      data: {
        plan,
        revenue: majorAmount(
          payment.settlement_amount - (payment.settlement_tax ?? 0),
          currency
        ),
        currency,
      },
    },
  })
  const fallback = { "user-agent": browserAgent }

  try {
    const saved =
      (await postEvent(body, visitorHeaders(payment) ?? fallback)) ||
      (await postEvent(body, fallback))
    if (!saved) throw new Error("Umami treated the event as a bot")
  } catch (error) {
    console.error("Umami payment event failed", {
      paymentId: payment.payment_id,
      reason: error instanceof Error ? error.message : "unknown",
    })
  }
}

export { sendPaymentEvent }
