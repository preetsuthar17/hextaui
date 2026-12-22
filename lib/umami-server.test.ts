import type { Payment } from "dodopayments/resources/payments"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { sendPaymentEvent } from "@/lib/umami-server"

const visit = { visit_ip: "203.0.113.7", visit_ua: "Mozilla/5.0 Buyer" }

function payment(overrides: Partial<Payment> = {}) {
  return {
    payment_id: "pay_1",
    settlement_amount: 4900,
    settlement_tax: 0,
    settlement_currency: "USD",
    metadata: visit,
    ...overrides,
  } as Payment
}

const fetchMock = vi.fn<typeof fetch>()

function sent(index = 0) {
  const [url, init] = fetchMock.mock.calls[index]
  return {
    url: String(url),
    headers: init?.headers as Record<string, string>,
    payload: JSON.parse(String(init?.body)).payload,
  }
}

beforeEach(() => {
  fetchMock.mockReset()
  fetchMock.mockImplementation(async () => Response.json({ cache: "token" }))
  vi.stubGlobal("fetch", fetchMock)
  vi.spyOn(console, "error").mockImplementation(() => {})
})

describe("sendPaymentEvent", () => {
  it("sends the sale as the buyer's visit", async () => {
    await sendPaymentEvent(payment(), "solo")

    expect(fetchMock).toHaveBeenCalledTimes(1)
    const { url, headers, payload } = sent()
    expect(url).toBe("https://analytics.preetsuthar.me/api/send")
    expect(headers).toMatchObject({
      "x-visitor-ip": "203.0.113.7",
      "user-agent": "Mozilla/5.0 Buyer",
    })
    expect(payload).toMatchObject({
      name: "payment",
      hostname: "hextaui.com",
      data: { plan: "solo", revenue: 49, currency: "USD" },
    })
  })

  it.each([
    ["DKK settled in USD", 1125, 225, "USD", 9],
    ["EUR", 5669, 1097, "EUR", 45.72],
    ["no tax", 4900, null, "USD", 49],
  ] as const)(
    "reports revenue before tax for %s",
    async (_, amount, tax, currency, revenue) => {
      await sendPaymentEvent(
        payment({
          settlement_amount: amount,
          settlement_tax: tax,
          settlement_currency: currency,
        }),
        "team"
      )
      expect(sent().payload.data).toEqual({ plan: "team", revenue, currency })
    }
  )

  it("sends an unattributed sale when the visit is unknown", async () => {
    await sendPaymentEvent(payment({ metadata: {} }), "solo")
    expect(sent().headers).not.toHaveProperty("x-visitor-ip")
    expect(sent().headers["user-agent"]).toContain("Chrome/")
  })

  it("resends once when Umami takes the buyer for a bot", async () => {
    fetchMock.mockImplementationOnce(async () =>
      Response.json({ beep: "boop" })
    )
    await sendPaymentEvent(payment(), "solo")

    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(sent(1).headers).not.toHaveProperty("x-visitor-ip")
    expect(console.error).not.toHaveBeenCalled()
  })

  it.each([
    ["is unreachable", () => Promise.reject(new Error("down"))],
    ["answers 500", async () => new Response(null, { status: 500 })],
    ["keeps dropping it", async () => Response.json({ beep: "boop" })],
  ])("logs only the payment id when Umami %s", async (_, answer) => {
    fetchMock.mockImplementation(answer)
    await expect(sendPaymentEvent(payment(), "solo")).resolves.toBeUndefined()

    const logged = JSON.stringify(vi.mocked(console.error).mock.calls)
    expect(logged).toContain("pay_1")
    expect(logged).not.toContain("203.0.113.7")
  })
})
