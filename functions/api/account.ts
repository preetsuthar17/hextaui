import { getAuth } from "@/lib/auth"
import { eq } from "drizzle-orm"

import { getDb, schema } from "@/lib/db"
import {
  adoptGuestPurchases,
  confirmPayment,
  findProAccess,
  upgradeOffer,
  type PaymentsEnv,
} from "@/lib/payments"
import { isSameOrigin } from "@/lib/origin"
import { apiError, sameOriginError, signInError } from "@/lib/api-error"

type Context = {
  request: Request
  env: PaymentsEnv
}

function isOptionalBoolean(value: unknown): value is boolean | undefined {
  return value === undefined || typeof value === "boolean"
}

function offSince(on: boolean | undefined) {
  return on === undefined ? undefined : on ? null : new Date()
}

export async function onRequestGet({ request, env }: Context) {
  const session = await getAuth(env).api.getSession({
    headers: request.headers,
  })
  if (!session) {
    return signInError()
  }

  const db = getDb(env.DB)
  const userId = session.user.id
  await adoptGuestPurchases(db, session.user)
  let access = await findProAccess(db, userId)

  const paymentId = new URL(request.url).searchParams.get("payment_id")
  if (paymentId?.startsWith("pay_") && access?.purchase.id !== paymentId) {
    await confirmPayment(env, db, paymentId, userId)
    access = await findProAccess(db, userId)
  }

  const [accounts, [profile]] = await Promise.all([
    db
      .select({ providerId: schema.account.providerId })
      .from(schema.account)
      .where(eq(schema.account.userId, userId)),
    db
      .select({
        unsubscribedAt: schema.user.unsubscribedAt,
        whatsNewOffAt: schema.user.whatsNewOffAt,
      })
      .from(schema.user)
      .where(eq(schema.user.id, userId)),
  ])

  return Response.json(
    {
      pro: Boolean(access),
      plan: access?.plan ?? null,
      via: access?.via ?? null,
      teamOwner: access?.via === "member" ? access.ownerName : null,
      purchasedAt: access?.purchase.createdAt ?? null,
      upgradeCredit: upgradeOffer(env, access)?.credit ?? null,
      providers: [...new Set(accounts.map((account) => account.providerId))],
      emailUpdates: !profile?.unsubscribedAt,
      whatsNew: !profile?.whatsNewOffAt,
    },
    { headers: { "cache-control": "no-store" } }
  )
}

export async function onRequestPatch({ request, env }: Context) {
  if (!isSameOrigin(request, env.BETTER_AUTH_URL)) {
    return sameOriginError()
  }
  const session = await getAuth(env).api.getSession({
    headers: request.headers,
  })
  if (!session) {
    return signInError()
  }

  const body = (await request.json().catch(() => null)) as {
    emailUpdates?: unknown
    whatsNew?: unknown
  } | null
  const emailUpdates = body?.emailUpdates
  const whatsNew = body?.whatsNew
  if (
    (emailUpdates === undefined && whatsNew === undefined) ||
    !isOptionalBoolean(emailUpdates) ||
    !isOptionalBoolean(whatsNew)
  ) {
    return apiError("bad_request", {
      error: "Choose which updates to get",
      detail: "Send emailUpdates, whatsNew or both, each set to true or false.",
      resolution:
        'Send { "emailUpdates": false } to stop release emails, or { "whatsNew": false } to stop the What’s new dialog.',
    })
  }

  await getDb(env.DB)
    .update(schema.user)
    .set({
      unsubscribedAt: offSince(emailUpdates),
      whatsNewOffAt: offSince(whatsNew),
    })
    .where(eq(schema.user.id, session.user.id))

  return Response.json(
    { emailUpdates, whatsNew },
    { headers: { "cache-control": "no-store" } }
  )
}
