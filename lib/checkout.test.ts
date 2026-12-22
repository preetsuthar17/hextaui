import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { onRequestPost } from "@/functions/api/checkout"
import { getDb, schema } from "@/lib/db"
import type { PaymentsEnv } from "@/lib/payments"
import { verifyClaim } from "@/lib/purchase-claim"
import { createSqliteD1 } from "@/lib/testing/sqlite-d1"

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  getSession: vi.fn(),
}))

vi.mock("dodopayments", () => ({
  default: class {
    checkoutSessions = { create: mocks.create }
  },
}))

vi.mock("@/lib/auth", () => ({
  getAuth: () => ({ api: { getSession: mocks.getSession } }),
}))

const secret = "test-secret-with-enough-entropy"

function makeEnv() {
  return {
    DB: createSqliteD1().d1,
    BETTER_AUTH_SECRET: secret,
    BETTER_AUTH_URL: "https://hextaui.com",
    DODO_PAYMENTS_API_KEY: "key",
    DODO_PAYMENTS_WEBHOOK_KEY: "whsec",
    DODO_PAYMENTS_ENVIRONMENT: "test_mode",
    DODO_SOLO_EARLY_PRODUCT_ID: "pdt_solo_early",
    DODO_SOLO_PRODUCT_ID: "pdt_solo",
    DODO_TEAM_EARLY_PRODUCT_ID: "pdt_team_early",
    DODO_TEAM_PRODUCT_ID: "pdt_team",
    DODO_SOLO_INDIA_PRODUCT_ID: "pdt_solo_india",
    DODO_TEAM_INDIA_PRODUCT_ID: "pdt_team_india",
  } as unknown as PaymentsEnv
}

function post(body: unknown, origin = "https://hextaui.com") {
  return new Request("https://hextaui.com/api/checkout", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  })
}

type CheckoutParams = {
  customer?: { email: string }
  metadata: Record<string, string>
  return_url: string
}

beforeEach(() => {
  mocks.create.mockReset()
  mocks.create.mockResolvedValue({ checkout_url: "https://checkout.dodo/x" })
  mocks.getSession.mockReset()
})

afterEach(() => {
  vi.useRealTimers()
})

function setNow(now: string) {
  vi.useFakeTimers({ toFake: ["Date"], now: new Date(now) })
}

describe("POST /api/checkout", () => {
  it("rejects other origins", async () => {
    const response = await onRequestPost({
      request: post({ plan: "solo" }, "https://evil.example"),
      env: makeEnv(),
    })
    expect(response.status).toBe(403)
    expect(mocks.create).not.toHaveBeenCalled()
  })

  it("sends signed-out visitors straight to checkout with a claim link", async () => {
    mocks.getSession.mockResolvedValue(null)
    const response = await onRequestPost({
      request: post({ plan: "solo" }),
      env: makeEnv(),
    })

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ url: "https://checkout.dodo/x" })
    const params = mocks.create.mock.calls[0][0] as CheckoutParams
    expect(params.customer).toBeUndefined()
    expect(params.metadata.user_id).toBeUndefined()
    expect(params.metadata.plan).toBe("solo")

    const returnUrl = new URL(params.return_url)
    expect(returnUrl.pathname).toBe("/account")
    expect(returnUrl.searchParams.get("checkout")).toBe("done")
    expect(
      await verifyClaim(
        secret,
        params.metadata.claim,
        returnUrl.searchParams.get("claim")
      )
    ).toBe(true)
  })

  it("keeps the user id and email for signed-in buyers", async () => {
    mocks.getSession.mockResolvedValue({
      user: { id: "u1", email: "ada@example.com", name: "Ada" },
    })
    await onRequestPost({ request: post({ plan: "team" }), env: makeEnv() })

    const params = mocks.create.mock.calls[0][0] as CheckoutParams
    expect(params.customer).toEqual({ email: "ada@example.com", name: "Ada" })
    expect(params.metadata).toMatchObject({ user_id: "u1", plan: "team" })
    expect(params.metadata.claim).toBeTruthy()
  })

  it("stores the buyer's IP and user agent on the payment", async () => {
    mocks.getSession.mockResolvedValue(null)
    const request = post({ plan: "solo" })
    request.headers.set("cf-connecting-ip", "203.0.113.7")
    request.headers.set("user-agent", "Mozilla/5.0 Test")
    await onRequestPost({ request, env: makeEnv() })

    const params = mocks.create.mock.calls[0][0] as CheckoutParams
    expect(params.metadata).toMatchObject({
      plan: "solo",
      visit_ip: "203.0.113.7",
      visit_ua: "Mozilla/5.0 Test",
    })
  })

  it.each([
    ["the IP is missing", { "user-agent": "Mozilla/5.0 Test" }],
    ["the user agent is missing", { "cf-connecting-ip": "203.0.113.7" }],
    [
      "the user agent is over Dodo's limit",
      { "cf-connecting-ip": "203.0.113.7", "user-agent": "a".repeat(501) },
    ],
  ])(
    "still opens checkout without visit details when %s",
    async (_, headers) => {
      mocks.getSession.mockResolvedValue(null)
      const request = post({ plan: "solo" })
      for (const [name, value] of Object.entries(headers)) {
        request.headers.set(name, value)
      }
      const response = await onRequestPost({ request, env: makeEnv() })

      expect(response.status).toBe(200)
      const params = mocks.create.mock.calls[0][0] as CheckoutParams
      expect(Object.keys(params.metadata).sort()).toEqual(["claim", "plan"])
    }
  )

  it("skips checkout for a plan the account already has", async () => {
    const env = makeEnv()
    const db = getDb(env.DB)
    await db.insert(schema.user).values({
      id: "u1",
      name: "Ada",
      email: "ada@example.com",
      emailVerified: true,
    })
    await db.insert(schema.purchase).values({
      id: "pay_1",
      userId: "u1",
      productId: "pdt_team",
      plan: "team",
      customerId: "cus_1",
      status: "paid",
      amount: 14900,
      currency: "USD",
    })
    mocks.getSession.mockResolvedValue({
      user: { id: "u1", email: "ada@example.com", name: "Ada" },
    })

    const response = await onRequestPost({
      request: post({ plan: "solo" }),
      env,
    })
    expect(await response.json()).toEqual({ url: "/account" })
    expect(mocks.create).not.toHaveBeenCalled()
  })

  it.each([
    ["solo", "pdt_solo_early"],
    ["team", "pdt_team"],
  ])("sells %s with the product at its current price", async (plan, id) => {
    mocks.getSession.mockResolvedValue(null)
    await onRequestPost({ request: post({ plan }), env: makeEnv() })
    expect(mocks.create.mock.calls[0][0]).toMatchObject({
      product_cart: [{ product_id: id, quantity: 1 }],
    })
  })

  it.each([
    ["solo", "pdt_solo_india"],
    ["team", "pdt_team_india"],
  ])("sells %s at the India price by UPI only", async (plan, id) => {
    setNow("2027-01-28T18:29:59Z")
    mocks.getSession.mockResolvedValue(null)
    await onRequestPost({ request: post({ plan, upi: true }), env: makeEnv() })
    const params = mocks.create.mock.calls[0][0]
    expect(params).toMatchObject({
      product_cart: [{ product_id: id, quantity: 1 }],
      allowed_payment_method_types: ["upi_intent"],
      billing_address: { country: "IN" },
      billing_currency: "INR",
      minimal_address: true,
      feature_flags: { allow_discount_code: false },
    })
    expect(params.discount_codes).toBeUndefined()
  })

  it("refuses UPI checkout once the India price has ended", async () => {
    setNow("2027-01-28T18:30:00Z")
    mocks.getSession.mockResolvedValue(null)
    const response = await onRequestPost({
      request: post({ plan: "solo", upi: true }),
      env: makeEnv(),
    })
    expect(response.status).toBe(404)
    expect(mocks.create).not.toHaveBeenCalled()
  })

  it("refuses UPI checkout when the India product is missing", async () => {
    setNow("2027-01-10T00:00:00Z")
    mocks.getSession.mockResolvedValue(null)
    const response = await onRequestPost({
      request: post({ plan: "solo", upi: true }),
      env: { ...makeEnv(), DODO_SOLO_INDIA_PRODUCT_ID: "" },
    })
    expect(response.status).toBe(404)
    expect(mocks.create).not.toHaveBeenCalled()
  })

  it("leaves payment methods open on the normal checkout", async () => {
    mocks.getSession.mockResolvedValue(null)
    await onRequestPost({ request: post({ plan: "solo" }), env: makeEnv() })
    const params = mocks.create.mock.calls[0][0]
    expect(params.minimal_address).toBe(true)
    expect(params.allowed_payment_method_types).toBeUndefined()
    expect(params.billing_address).toBeUndefined()
  })

  it("rejects unknown plans", async () => {
    mocks.getSession.mockResolvedValue(null)
    const response = await onRequestPost({
      request: post({ plan: "enterprise" }),
      env: makeEnv(),
    })
    expect(response.status).toBe(400)
  })

  it("rejects the retired Unlimited plan", async () => {
    mocks.getSession.mockResolvedValue(null)
    const response = await onRequestPost({
      request: post({ plan: "unlimited" }),
      env: makeEnv(),
    })
    expect(response.status).toBe(400)
    expect(mocks.create).not.toHaveBeenCalled()
  })
})
