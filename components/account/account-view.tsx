"use client"

import { useEffect, useRef, useState } from "react"
import Link from "@/components/site/link"
import {
  IconAlertTriangle,
  IconCheck,
  IconCircleCheck,
  IconCircleX,
  IconLock,
} from "@tabler/icons-react"

import { ProTokens, request } from "@/components/account/pro-tokens"
import { TeamSeats } from "@/components/account/team-seats"
import { SignInOptions } from "@/components/account/sign-in-options"
import { useInAppBrowserGate } from "@/components/site/open-in-browser"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import {
  signOut,
  startCheckout,
  useSession,
  writeCachedPro,
} from "@/lib/auth-client"
import {
  allProPlans,
  formatPrice,
  isTeamPlan,
  proPlans,
  refundDays,
  sale,
  salePlanIds,
  type ProPlanId,
  type SalePlanId,
} from "@/lib/pro/pricing"
import { PayByCard } from "@/components/site/pricing-checkout"
import { usePlanOffer, usePlanPrice, useSaleActive } from "@/lib/pro/use-sale"
import { trackPurchaseCompleted } from "@/lib/purchase-tracking"
import { siteContactEmail } from "@/lib/site"
import { writeWhatsNewOff } from "@/lib/whats-new"
import {
  claimHref,
  postClaim,
  takeCheckoutReturn,
  writeStoredClaim,
  type CheckoutReturn,
  type ClaimResponse,
  type StoredClaim,
} from "@/lib/claim-client"

type ProPlan = (typeof proPlans)[SalePlanId]

type Plan = {
  pro: boolean
  plan: ProPlanId | null
  via: "owner" | "member" | null
  teamOwner: string | null
  purchasedAt: string | null
  upgradeCredit: number | null
  providers: string[]
  emailUpdates: boolean
  whatsNew: boolean
}

const providerNames: Record<string, string> = {
  github: "GitHub",
  google: "Google",
}

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "long" })

const proFeatures = [
  "Every Pro block, including future categories",
  "Install with the shadcn CLI or copy the code",
  "Unlimited personal and commercial projects, including client work",
]

const signInErrors: Record<string, string> = {
  email_not_found:
    "GitHub didn’t share an email address for your account. Add a verified email on GitHub, then try again.",
  account_already_linked_to_different_user:
    "This GitHub account is already linked to another HextaUI account.",
}

function useSignInError() {
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const url = new URL(window.location.href)
    const code = url.searchParams.get("error")
    if (!code) return
    setError(
      signInErrors[code] ?? "Sign in didn’t finish. Try again in a moment."
    )
    url.searchParams.delete("error")
    url.searchParams.delete("error_description")
    window.history.replaceState(null, "", url.pathname + url.search)
  }, [])

  return error
}

async function fetchPlan(paymentId: string | null) {
  const query = paymentId ? `?payment_id=${encodeURIComponent(paymentId)}` : ""
  const response = await fetch(`/api/account${query}`)
  if (!response.ok) throw new Error("Could not load your plan")
  const plan = (await response.json()) as Plan
  writeCachedPro(plan.pro)
  writeWhatsNewOff(plan.whatsNew === false)
  return plan
}

function useCheckoutReturn() {
  const taken = useRef<CheckoutReturn | null>(null)
  const [state, setState] = useState<CheckoutReturn | null>(null)

  useEffect(() => {
    taken.current ??= takeCheckoutReturn()
    setState(taken.current)
  }, [])

  return state
}

type ClaimState = {
  checking: boolean
  settled: boolean
  result: ClaimResponse | null
}

const claimAttempts = 15

function settlesClaim(result: ClaimResponse, signedIn: boolean) {
  if (result.status === "pending") return false
  if (result.status !== "paid") return true
  return signedIn ? true : result.account === "this"
}

function useClaim(
  claim: StoredClaim | null,
  ready: boolean,
  signedIn: boolean
) {
  const [state, setState] = useState<ClaimState>({
    checking: false,
    settled: false,
    result: null,
  })

  useEffect(() => {
    if (!claim || !ready) return
    let active = true
    let timer: ReturnType<typeof setTimeout> | undefined
    let attempts = claimAttempts
    setState({ checking: true, settled: false, result: null })

    const load = async () => {
      const result = await postClaim(claim)
      if (!active) return
      if ((!result || result.status === "pending") && --attempts > 0) {
        timer = setTimeout(load, 2000)
        return
      }
      if (result && "report" in result && result.report) {
        trackPurchaseCompleted(result)
      }
      if (result && settlesClaim(result, signedIn)) writeStoredClaim(null)
      setState({ checking: false, settled: true, result })
    }

    load()
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [claim, ready, signedIn])

  return state
}

function usePlan(
  enabled: boolean,
  confirmPaymentId: string | null,
  version: number
) {
  const [plan, setPlan] = useState<Plan | null>(null)
  const [confirming, setConfirming] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let active = true
    let timer: ReturnType<typeof setTimeout> | undefined
    let attempts = confirmPaymentId ? 15 : 0

    const load = async () => {
      const next = await fetchPlan(confirmPaymentId).catch(() => null)
      if (!active) return
      if (next) setPlan(next)
      if (next && !next.pro && attempts > 0) {
        attempts -= 1
        setConfirming(true)
        timer = setTimeout(load, 2000)
        return
      }
      setConfirming(false)
    }

    load()
    return () => {
      active = false
      clearTimeout(timer)
    }
  }, [enabled, confirmPaymentId, version])

  return { plan, confirming }
}

function PlanCard({ plan }: { plan: ProPlan }) {
  const { guard, dialog } = useInAppBrowserGate()
  const price = usePlanPrice(plan.id)
  const offer = usePlanOffer(plan.id)

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-panel p-5">
      <div className="flex flex-col gap-1">
        <h3 className="font-medium">{plan.name}</h3>
        <p className="text-sm text-pretty text-muted-foreground">
          {plan.summary}
        </p>
      </div>
      <p className="mt-auto flex items-baseline gap-2 tabular-nums">
        <span className="text-2xl font-semibold tracking-tight">
          {offer.price}
        </span>
        {!offer.upi && price < plan.price ? (
          <s className="text-sm text-muted-foreground">
            <span className="sr-only">Was </span>${plan.price}
          </s>
        ) : null}
        <span className="text-sm text-muted-foreground">
          {offer.upi ? "once by UPI, GST included" : "once"}
        </span>
      </p>
      <Button
        variant={plan.id === "solo" ? "default" : "outline"}
        feedback
        successLabel="Redirecting…"
        errorLabel="Try again"
        onClick={() =>
          guard("checkout", () => startCheckout(plan.id, offer.upi))
        }
      >
        Get {plan.name}
      </Button>
      <PayByCard plan={plan.id} />
      {dialog}
    </div>
  )
}

function ProUpgrade() {
  return (
    <Card render={<section />}>
      <CardHeader>
        <CardTitle render={<h2 />}>HextaUI Pro</CardTitle>
        <CardDescription>One payment, no subscription.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-5">
          <ul className="flex flex-col gap-2 text-sm">
            {proFeatures.map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <IconCheck className="size-4 shrink-0 text-muted-foreground" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="grid gap-3 sm:grid-cols-2">
            {salePlanIds.map((id) => (
              <PlanCard key={id} plan={proPlans[id]} />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            By buying you agree to the{" "}
            <Link href="/legal/terms" className="underline underline-offset-4">
              Terms
            </Link>{" "}
            and{" "}
            <Link
              href="/legal/license"
              className="underline underline-offset-4"
            >
              Pro License
            </Link>
            . Refundable within {refundDays} days, no questions asked, see the{" "}
            <Link
              href="/legal/refunds"
              className="underline underline-offset-4"
            >
              Refund Policy
            </Link>
            .
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

function TeamUpgrade({ credit }: { credit: number }) {
  const { guard, dialog } = useInAppBrowserGate()
  const onSale = useSaleActive()
  const teamPrice = usePlanPrice("team")
  const upgradePrice = formatPrice(
    onSale ? teamPrice : proPlans.team.price - credit
  )

  return (
    <Card render={<section />}>
      <CardHeader>
        <CardTitle render={<h2 />}>Need seats for your team?</CardTitle>
        <CardDescription>
          Move to Team for up to {proPlans.team.seats} developers, with one
          shared token allowed in CI.{" "}
          {onSale
            ? `For ${sale.name}, Team is ${upgradePrice} once instead of $${proPlans.team.price}.`
            : `Your Solo purchase counts for $${credit}, so it’s ${upgradePrice} once.`}
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button
          variant="outline"
          feedback
          successLabel="Redirecting…"
          errorLabel="Try again"
          onClick={() => guard("checkout", () => startCheckout("team"))}
        >
          Upgrade to Team for {upgradePrice}
        </Button>
      </CardFooter>
      {dialog}
    </Card>
  )
}

function UpdateSwitch({
  id,
  label,
  description,
  defaultChecked,
  onSave,
}: {
  id: string
  label: string
  description: string
  defaultChecked: boolean
  onSave: (on: boolean) => Promise<unknown>
}) {
  const [failed, setFailed] = useState(false)

  const save = async (on: boolean) => {
    setFailed(false)
    try {
      await onSave(on)
    } catch (error) {
      setFailed(true)
      throw error
    }
  }

  return (
    <Field orientation="horizontal">
      <FieldContent>
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        <FieldDescription>{description}</FieldDescription>
        {failed ? (
          <FieldError match role="alert">
            Couldn’t save this. Try again.
          </FieldError>
        ) : null}
      </FieldContent>
      <Switch id={id} defaultChecked={defaultChecked} onCheckedChange={save} />
    </Field>
  )
}

function saveUpdates(
  change: { emailUpdates: boolean } | { whatsNew: boolean }
) {
  return request("/api/account", {
    method: "PATCH",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(change),
  })
}

function UpdateSettings({ plan }: { plan: Plan }) {
  return (
    <Card render={<section />}>
      <CardHeader>
        <CardTitle render={<h2 />}>Updates</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-5">
          <UpdateSwitch
            id="email-updates"
            label="Release emails"
            description="A short email when new components and blocks ship."
            defaultChecked={plan.emailUpdates}
            onSave={(emailUpdates) => saveUpdates({ emailUpdates })}
          />
          <UpdateSwitch
            id="whats-new"
            label="What’s new dialog"
            description="A one-time note on the site after a big release."
            defaultChecked={plan.whatsNew}
            onSave={async (whatsNew) => {
              await saveUpdates({ whatsNew })
              writeWhatsNewOff(!whatsNew)
            }}
          />
        </div>
      </CardContent>
    </Card>
  )
}

function PlanStatus({
  plan,
  confirming,
}: {
  plan: Plan | null
  confirming: boolean
}) {
  if (confirming) {
    return (
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <Spinner />
        Confirming your payment…
      </span>
    )
  }
  if (!plan) return <Skeleton className="h-5 w-12" />
  if (!plan.pro || !plan.plan) return <Badge>Free</Badge>
  return <Badge variant="success">Pro {allProPlans[plan.plan].name}</Badge>
}

function AccountView() {
  const signInError = useSignInError()

  return (
    <div className="flex flex-col gap-10">
      {signInError ? (
        <Alert variant="destructive">
          <IconCircleX />
          <AlertTitle>Couldn’t sign you in</AlertTitle>
          <AlertDescription>{signInError}</AlertDescription>
        </Alert>
      ) : null}
      <AccountContent />
    </div>
  )
}

function ClaimNotice({
  state,
  signedIn,
}: {
  state: ClaimState
  signedIn: boolean
}) {
  const { checking, result } = state

  if (checking) {
    return (
      <Alert>
        <Spinner />
        <AlertTitle>Confirming your payment…</AlertTitle>
        <AlertDescription>
          This takes a few seconds. You can keep this page open.
        </AlertDescription>
      </Alert>
    )
  }
  if (!result) return null

  if (result.status === "pending") {
    return (
      <Alert variant="info">
        <Spinner />
        <AlertTitle>Your payment is still processing</AlertTitle>
        <AlertDescription>
          Some payment methods take a few minutes. Reload this page in a minute
          and Pro unlocks once it clears. We also email you when it’s done.
        </AlertDescription>
      </Alert>
    )
  }
  if (result.status === "failed") {
    return (
      <Alert variant="destructive">
        <IconCircleX />
        <AlertTitle>The payment didn’t go through</AlertTitle>
        <AlertDescription>
          Nothing was unlocked. You can try again with another payment method.
        </AlertDescription>
      </Alert>
    )
  }
  if (result.status === "invalid") {
    return (
      <Alert variant="destructive">
        <IconCircleX />
        <AlertTitle>This link doesn’t match a payment</AlertTitle>
        <AlertDescription>
          Use the link from your purchase email, or email{" "}
          <a
            href={`mailto:${siteContactEmail}`}
            className="underline underline-offset-4"
          >
            {siteContactEmail}
          </a>{" "}
          with your receipt and we’ll sort it out.
        </AlertDescription>
      </Alert>
    )
  }
  if (result.status !== "paid") {
    return (
      <Alert variant="warning">
        <IconAlertTriangle />
        <AlertTitle>This payment was refunded</AlertTitle>
        <AlertDescription>
          A refunded payment doesn’t unlock Pro.
        </AlertDescription>
      </Alert>
    )
  }

  const planName = allProPlans[result.plan].name
  if (result.account === "this") {
    return (
      <Alert variant="success">
        <IconCircleCheck />
        <AlertTitle>Thanks! Pro {planName} is on this account</AlertTitle>
        <AlertDescription>
          Every Pro block is unlocked. Create a token below to install them with
          the shadcn CLI.
        </AlertDescription>
      </Alert>
    )
  }
  if (result.account === "other") {
    return (
      <Alert variant="warning">
        <IconAlertTriangle />
        <AlertTitle>
          {signedIn
            ? "This purchase is on another HextaUI account"
            : "Your purchase is on a HextaUI account"}
        </AlertTitle>
        <AlertDescription>
          {signedIn
            ? `Pro ${planName} belongs to the account${result.email ? ` that uses ${result.email}` : ""}. Sign out, then sign in with that account.`
            : `Sign in with the account${result.email ? ` that uses ${result.email}` : ""} to use Pro ${planName}.`}
        </AlertDescription>
      </Alert>
    )
  }
  return (
    <Alert variant="success">
      <IconCircleCheck />
      <AlertTitle>Payment received. One step left</AlertTitle>
      <AlertDescription>
        Sign in with GitHub or Google to unlock Pro {planName}. Any account
        works, even with a different email: the purchase moves to the account
        you sign in with.
        {result.email
          ? ` We also emailed a sign-in link to ${result.email}.`
          : ""}
      </AlertDescription>
    </Alert>
  )
}

function AccountContent() {
  const { session, pending } = useSession()
  const checkoutReturn = useCheckoutReturn()
  const claim = checkoutReturn?.claim ?? null
  const claimState = useClaim(claim, !pending, Boolean(session))
  const claimed =
    claimState.result?.status === "paid" && claimState.result.account === "this"
  const waitingForClaim = Boolean(claim) && !claimState.settled
  const confirmPaymentId =
    checkoutReturn?.checkoutDone && !claim ? checkoutReturn.paymentId : null
  const { plan, confirming } = usePlan(
    Boolean(session) && Boolean(checkoutReturn) && !waitingForClaim,
    confirmPaymentId,
    claimed ? 1 : 0
  )
  const owned = plan?.via === "owner" ? plan.plan : null
  const notice = <ClaimNotice state={claimState} signedIn={Boolean(session)} />
  const unclaimed =
    claimState.result?.status === "paid" && claimState.result.account === "none"

  if (pending) {
    return (
      <div className="flex items-center gap-4">
        <Skeleton className="size-14 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-48" />
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="flex flex-col gap-10">
        {notice}
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="stack">
              <IconLock />
            </EmptyMedia>
            <EmptyTitle>
              {unclaimed ? "Sign in to unlock Pro" : "Sign in to HextaUI"}
            </EmptyTitle>
            <EmptyDescription>
              Your account holds your Pro access and the tokens you use to
              install Pro blocks.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <SignInOptions openHref={claim ? claimHref(claim) : undefined} />
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  const { user } = session
  const busy = confirming || waitingForClaim || claimState.checking

  return (
    <div className="flex flex-col gap-4">
      {notice}
      <Card render={<section aria-label="Profile" />}>
        <CardHeader className="items-center">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar size="lg">
              {user.image ? <AvatarImage src={user.image} alt="" /> : null}
              <AvatarFallback>
                {user.name.slice(0, 1).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="truncate font-medium">{user.name}</p>
              <p className="truncate text-sm text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>
          <CardAction className="self-center">
            <Button variant="outline" size="sm" onClick={() => signOut()}>
              Sign out
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-8 gap-y-3 text-sm">
            <dt className="text-muted-foreground">Plan</dt>
            <dd>
              <PlanStatus plan={plan} confirming={busy} />
            </dd>
            {plan?.via === "member" ? (
              <>
                <dt className="text-muted-foreground">Seat on</dt>
                <dd>{plan.teamOwner}’s team</dd>
              </>
            ) : plan?.purchasedAt ? (
              <>
                <dt className="text-muted-foreground">Purchased</dt>
                <dd>{dateFormat.format(new Date(plan.purchasedAt))}</dd>
              </>
            ) : null}
            {plan && plan.providers.length > 0 ? (
              <>
                <dt className="text-muted-foreground">Signed in with</dt>
                <dd>
                  {plan.providers
                    .map((provider) => providerNames[provider] ?? provider)
                    .join(", ")}
                </dd>
              </>
            ) : null}
            <dt className="text-muted-foreground">Member since</dt>
            <dd>{dateFormat.format(new Date(user.createdAt))}</dd>
          </dl>
        </CardContent>
      </Card>
      {plan && !plan.pro && !busy ? <ProUpgrade /> : null}
      {owned && isTeamPlan(owned) ? <TeamSeats /> : null}
      {plan?.pro ? <ProTokens /> : null}
      {owned === "solo" && plan?.upgradeCredit ? (
        <TeamUpgrade credit={plan.upgradeCredit} />
      ) : null}
      {plan ? <UpdateSettings plan={plan} /> : null}
    </div>
  )
}

export { AccountView }
