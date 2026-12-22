import { visitMetadata } from "@/lib/attribution"
import { getAuth } from "@/lib/auth"
import { getDb } from "@/lib/db"
import { isSameOrigin } from "@/lib/origin"
import {
  checkoutProduct,
  findProAccess,
  getPayments,
  indiaProduct,
  upgradeOffer,
  type PaymentsEnv,
} from "@/lib/payments"
import { checkoutReturnUrl, createClaim } from "@/lib/purchase-claim"
import {
  isIndiaOfferActive,
  isSaleActive,
  isSalePlanId,
  planRank,
} from "@/lib/pro/pricing"
import { apiError, sameOriginError } from "@/lib/api-error"

type Context = {
  request: Request
  env: PaymentsEnv
}

export async function onRequestPost({ request, env }: Context) {
  if (!isSameOrigin(request, env.BETTER_AUTH_URL)) {
    return sameOriginError()
  }

  const body = (await request.json().catch(() => ({}))) as {
    plan?: unknown
    upi?: unknown
  }
  const upi = body.upi === true
  const plan = body.plan ?? "solo"
  if (!isSalePlanId(plan)) {
    return apiError("bad_request", {
      error: "Unknown plan",
      detail: "The plan must be solo or team.",
      resolution: 'Send { "plan": "solo" } or { "plan": "team" }.',
    })
  }

  if (upi && !isIndiaOfferActive()) {
    return apiError("not_found", {
      error: "The India price has ended",
      detail: "UPI checkout at the India price is no longer on sale.",
      resolution: 'Send { "plan": "solo" } or { "plan": "team" } without upi.',
    })
  }

  const session = await getAuth(env).api.getSession({
    headers: request.headers,
  })
  const user = session?.user ?? null
  const access = user ? await findProAccess(getDb(env.DB), user.id) : null

  if (access && planRank[access.plan] >= planRank[plan]) {
    return Response.json({ url: "/account" })
  }

  const saleCode = isSaleActive()
    ? plan === "solo"
      ? env.DODO_SALE_SOLO_DISCOUNT_CODE
      : env.DODO_SALE_TEAM_DISCOUNT_CODE
    : undefined
  const discountCode =
    saleCode || (plan === "team" ? upgradeOffer(env, access)?.code : undefined)

  const productId = upi ? indiaProduct(env, plan) : checkoutProduct(env, plan)
  if (!productId) {
    return apiError("not_found", {
      error: "This plan isn't on sale yet",
      detail: `The ${plan} plan has no product configured for checkout.`,
      resolution: "Choose another plan, or email hi@hextaui.com.",
    })
  }

  const claim = await createClaim(env.BETTER_AUTH_SECRET)
  const checkout = await getPayments(env).checkoutSessions.create({
    product_cart: [{ product_id: productId, quantity: 1 }],
    minimal_address: true,
    ...(upi
      ? {
          allowed_payment_method_types: ["upi_intent" as const],
          billing_address: { country: "IN" as const },
          billing_currency: "INR" as const,
          feature_flags: {
            allow_currency_selection: false,
            allow_discount_code: false,
          },
        }
      : discountCode
        ? { discount_codes: [discountCode] }
        : {}),
    ...(user ? { customer: { email: user.email, name: user.name } } : {}),
    metadata: {
      ...(user
        ? { user_id: user.id, plan, claim: claim.nonce }
        : { plan, claim: claim.nonce }),
      ...visitMetadata(request),
    },
    return_url: checkoutReturnUrl(env.BETTER_AUTH_URL, claim.token),
  })

  return Response.json({ url: checkout.checkout_url })
}
