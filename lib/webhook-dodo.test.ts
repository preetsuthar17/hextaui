import { beforeEach, describe, expect, it, vi } from "vitest"

import { onRequestPost } from "@/functions/api/webhooks/dodo"
import type { SponsorEnv } from "@/lib/sponsor-server"
import { createSqliteD1 } from "@/lib/testing/sqlite-d1"

const mocks = vi.hoisted(() => ({ unwrap: vi.fn() }))

vi.mock("dodopayments", () => ({
  default: class {
    webhooks = { unwrap: mocks.unwrap }
  },
}))

vi.mock("@/lib/email/account", () => ({
  sendPurchaseEmail: async () => undefined,
  sendGuestPurchaseEmail: async () => undefined,
}))

const fetchMock = vi.fn<typeof fetch>()

function succeeded(productId = "pdt_solo") {
  mocks.unwrap.mockReturnValue({
    type: "payment.succeeded",
    data: {
      payment_id: "pay_1",
      product_cart: [{ product_id: productId, quantity: 1 }],
      customer: { customer_id: "cus_1", email: "ada@example.com", name: "Ada" },
      metadata: {},
      total_amount: 4900,
      currency: "USD",
      settlement_amount: 4900,
      settlement_tax: 0,
      settlement_currency: "USD",
      refund_status: null,
    },
  })
}

async function deliver(overrides: Partial<SponsorEnv> = {}) {
  const background: Promise<unknown>[] = []
  const response = await onRequestPost({
    request: new Request("https://hextaui.com/api/webhooks/dodo", {
      method: "POST",
      body: "{}",
    }),
    env: {
      DB: createSqliteD1().d1,
      BETTER_AUTH_SECRET: "test-secret-with-enough-entropy",
      BETTER_AUTH_URL: "https://hextaui.com",
      DODO_PAYMENTS_ENVIRONMENT: "live_mode",
      DODO_SOLO_PRODUCT_ID: "pdt_solo",
      ...overrides,
    } as unknown as SponsorEnv,
    waitUntil: (promise) => background.push(promise),
  })
  await Promise.all(background)
  return { status: response.status, background: background.length }
}

beforeEach(() => {
  fetchMock.mockReset()
  fetchMock.mockImplementation(async () => Response.json({ cache: "token" }))
  vi.stubGlobal("fetch", fetchMock)
  vi.spyOn(console, "error").mockImplementation(() => {})
  succeeded()
})

describe("Dodo webhook revenue", () => {
  it("sends one payment event for a live HextaUI sale", async () => {
    expect(await deliver()).toEqual({ status: 204, background: 1 })
    expect(fetchMock).toHaveBeenCalledTimes(1)
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body))
    expect(body.payload.data.plan).toBe("solo")
  })

  it("ignores another product on the shared account", async () => {
    succeeded("pdt_other")
    expect((await deliver()).status).toBe(204)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("ignores test payments", async () => {
    await deliver({ DODO_PAYMENTS_ENVIRONMENT: "test_mode" })
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("sends nothing when the payment could not be recorded", async () => {
    const broken = {
      prepare: () => {
        throw new Error("D1 is down")
      },
    }
    await expect(
      deliver({ DB: broken as unknown as SponsorEnv["DB"] })
    ).rejects.toThrow()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("still accepts the webhook when Umami is down", async () => {
    fetchMock.mockRejectedValue(new Error("down"))
    expect((await deliver()).status).toBe(204)
  })
})
