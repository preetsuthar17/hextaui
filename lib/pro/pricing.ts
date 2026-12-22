const proPlans = {
  solo: {
    id: "solo",
    name: "Solo",
    price: 49,
    seats: 1,
    summary: "One developer, unlimited projects including client work.",
  },
  team: {
    id: "team",
    name: "Team",
    price: 249,
    seats: 10,
    summary:
      "Up to 10 developers on one invoice, with one shared token allowed in CI.",
  },
} as const

const legacyPlans = {
  unlimited: {
    id: "unlimited",
    name: "Unlimited",
    seats: null,
  },
} as const

const allProPlans = { ...proPlans, ...legacyPlans }

type ProPlanId = keyof typeof allProPlans

type SalePlanId = keyof typeof proPlans

const salePlanIds = Object.keys(proPlans) as SalePlanId[]

const teamPlanIds = ["team", "unlimited"] as const satisfies ProPlanId[]

type TeamPlanId = (typeof teamPlanIds)[number]

const planRank: Record<ProPlanId, number> = { solo: 0, team: 1, unlimited: 2 }

const refundDays = 30

const earlySoloPrice = 49

const regularSoloPrice = 79

const indiaOffer = {
  prices: { solo: 2999, team: 14999 },
  endsAt: "2027-01-28T18:30:00Z",
  lastDay: "January 28",
} as const

const sale = {
  name: "Black Friday",
  prices: { solo: 49, team: 149 },
  endsAt: "2026-12-01T08:00:00Z",
} as const

function isSaleActive(now = Date.now()) {
  return now < Date.parse(sale.endsAt)
}

function isIndiaOfferActive(now = Date.now()) {
  return now < Date.parse(indiaOffer.endsAt)
}

function planPrice(plan: SalePlanId, now = Date.now()) {
  return isSaleActive(now) ? sale.prices[plan] : proPlans[plan].price
}

function formatPrice(value: number) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`
}

function formatIndiaPrice(plan: SalePlanId) {
  return `₹${indiaOffer.prices[plan].toLocaleString("en-IN")}`
}

function isProPlanId(value: unknown): value is ProPlanId {
  return typeof value === "string" && Object.hasOwn(allProPlans, value)
}

function isSalePlanId(value: unknown): value is SalePlanId {
  return typeof value === "string" && Object.hasOwn(proPlans, value)
}

function isTeamPlan(plan: ProPlanId): plan is TeamPlanId {
  return plan !== "solo"
}

export {
  allProPlans,
  earlySoloPrice,
  formatIndiaPrice,
  formatPrice,
  indiaOffer,
  isIndiaOfferActive,
  isProPlanId,
  isSaleActive,
  isSalePlanId,
  isTeamPlan,
  planPrice,
  planRank,
  proPlans,
  refundDays,
  regularSoloPrice,
  sale,
  salePlanIds,
  teamPlanIds,
  type ProPlanId,
  type SalePlanId,
  type TeamPlanId,
}
