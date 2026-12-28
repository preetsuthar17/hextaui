import { docsComponents, docsHooks, docsUtilities } from "@/lib/docs"
import { frontmatter } from "@/lib/frontmatter"
import { proBlocks } from "@/lib/pro/catalog"
import {
  formatIndiaPrice,
  formatPrice,
  indiaOffer,
  isIndiaOfferActive,
  planPrice,
  proPlans,
  refundDays,
  sale,
  salePlanIds,
  type SalePlanId,
} from "@/lib/pro/pricing"
import { absoluteUrl, siteContactEmail, siteName } from "@/lib/site"

const pricingUpdated = "2026-12-28"
const pricingCurrency = "USD"
const indiaPrice = `In India, Solo is ${formatIndiaPrice("solo")} and Team is ${formatIndiaPrice("team")}, including GST, when you pay by UPI, until ${indiaOffer.lastDay}.`

const freeBlockTitles = proBlocks
  .filter((block) => block.free)
  .map((block) => block.title)

const freePlan = {
  name: `${siteName} components`,
  price: 0,
  summary:
    "Every component, hook and utility, free under the MIT License for personal and commercial work.",
  includes: [
    "All components, hooks and utilities with their full source",
    ...(freeBlockTitles.length > 0
      ? [
          `The ${freeBlockTitles.join(" and ")} Pro block${freeBlockTitles.length === 1 ? "" : "s"}, free to install with no account`,
        ]
      : []),
    "Install with the shadcn CLI, no account needed",
    "Docs, Markdown docs, llms.txt and the MCP server",
  ],
}

const proSummary = `Ship your AI app’s chat UI in days, not weeks: chat that streams, stops and retries, tool calls that ask first, voice and agent states that already work, and the account, settings and dashboard screens around them as they ship. One payment, no subscription.`

const proIncludes = [
  "Every Pro block, plus every future category, installed with the shadcn CLI from a private registry",
  "Vercel AI SDK examples for chat and agent blocks, with keyboard support and screen-reader labels in every block",
  "Unlimited personal and commercial projects, including client work and products you sell",
  "API tokens for the CLI and scripts",
  `${refundDays}-day refund, no questions asked`,
]

function planInfo(id: SalePlanId) {
  const plan = proPlans[id]
  return {
    id,
    name: `${siteName} Pro ${plan.name}`,
    shortName: plan.name,
    price: planPrice(id),
    listPrice: plan.price,
    seats: plan.seats,
    summary: plan.summary,
  }
}

const proPlanInfo = salePlanIds.map(planInfo)

function priceLabel(plan: ReturnType<typeof planInfo>) {
  return plan.price < plan.listPrice
    ? `${formatPrice(plan.price)} once (${sale.name} price, usually $${plan.listPrice})`
    : `$${plan.price} once`
}

const pricingQuestions = [
  {
    question: "Is there a subscription?",
    answer:
      "No. Pro is a single payment, and every block released later is included.",
  },
  {
    question: "Do I need an account to buy?",
    answer:
      "No. Pay first, then sign in with GitHub or Google to unlock Pro. Sign in with the email you paid with and it unlocks on its own; with any other account, the page you return to and your purchase email have a link that moves it there.",
  },
  {
    question: "Solo or Team?",
    answer: `Solo covers one developer. Team covers up to ${proPlans.team.seats} developers on one invoice: the buyer adds teammates by email on their account page, and the team may keep one shared token in CI. Clients and colleagues who only use the finished product don't need a seat.`,
  },
  {
    question: "Can I try it before I pay?",
    answer: `Every block has a live preview${freeBlockTitles.length > 0 ? `, and ${freeBlockTitles.join(" and ")} is free to install in your own project` : ""}.`,
  },
  {
    question: "I bought Solo. Can I move to Team?",
    answer:
      "Yes. Email from your account's address and you only pay the difference.",
  },
  {
    question: "Can Pro blocks go in an open-source project?",
    answer:
      "Yes, in an open-source end product, as long as it isn't a UI library, kit or template collection.",
  },
  {
    question: "How do I install the blocks?",
    answer:
      "Create a token on your account page, add the @hextaui-pro registry to components.json, then install any block with the shadcn CLI, for example npx shadcn add @hextaui-pro/chat-thread. You can also copy the code from any block page.",
  },
  {
    question: "How do refunds work?",
    answer: `You get a full refund within ${refundDays} days of buying, no questions asked. Email ${siteContactEmail} from, or mentioning, the email you paid with, and the money goes back to your original payment method, usually within 5 to 10 business days. Pro access, team seats, API tokens for Pro blocks and the Pro License then end.`,
  },
]

const featuredBlockNames = ["chat-thread", "tool-calls", "checkout", "settings"]

function getFeaturedBlocks() {
  return featuredBlockNames.flatMap((name) => {
    const block = proBlocks.find((item) => item.name === name)
    return block
      ? [{ name: block.name, title: block.title, free: Boolean(block.free) }]
      : []
  })
}

function getPricingBlocks() {
  return proBlocks.map((block) => ({
    title: block.title,
    description: block.description,
    free: Boolean(block.free),
    url: absoluteUrl(`/blocks/${block.name}`),
  }))
}

function getPricingMarkdown() {
  const bullets = (items: string[]) =>
    items.map((item) => `- ${item}`).join("\n")
  const [solo, team] = proPlanInfo
  const description = `${siteName} components are free under the MIT License. ${siteName} Pro is a one-time payment: Solo ${priceLabel(solo)}, Team ${priceLabel(team)}.`
  return `${[
    frontmatter({
      title: `${siteName} pricing`,
      description,
      canonical: absoluteUrl("/pricing"),
      "last-updated": pricingUpdated,
    }),
    `# ${siteName} pricing`,
    `> ${description}`,
    `Prices are in ${pricingCurrency}. ${isIndiaOfferActive() ? `${indiaPrice} ` : ""}Payments are handled by Dodo Payments.`,
    `## ${freePlan.name}: free`,
    freePlan.summary,
    bullets(freePlan.includes),
    ...proPlanInfo.flatMap((plan) => [
      `## ${plan.name}: ${priceLabel(plan)}`,
      plan.summary,
    ]),
    `## What every Pro plan includes`,
    proSummary,
    bullets(proIncludes),
    `### Blocks included (${proBlocks.length})`,
    bullets(
      getPricingBlocks().map(
        (block) =>
          `[${block.title}](${block.url})${block.free ? " (free)" : ""}: ${block.description}`
      )
    ),
    "## Compare plans",
    [
      `| | ${freePlan.name} | ${solo.name} | ${team.name} |`,
      "| --- | --- | --- | --- |",
      `| Price (${pricingCurrency}) | $0 | ${priceLabel(solo)} | ${priceLabel(team)} |`,
      "| Billing | None | One-time payment | One-time payment |",
      `| Developers | Anyone | 1 | Up to ${team.seats} |`,
      "| License | MIT | Pro License | Pro License |",
      `| Components, hooks and utilities | All ${docsComponents.length + docsHooks.length + docsUtilities.length} | All | All |`,
      `| Pro blocks | ${freeBlockTitles.length > 0 ? freeBlockTitles.join(", ") : "None"} | All ${proBlocks.length}, plus future ones | All ${proBlocks.length}, plus future ones |`,
      "| Shared token in CI | Not needed | No | Yes, one |",
      "| Commercial use and client work | Yes | Yes | Yes |",
      `| Refund | Not applicable | ${refundDays} days, no questions asked | ${refundDays} days, no questions asked |`,
    ].join("\n"),
    "## Common questions",
    ...pricingQuestions.flatMap((item) => [
      `### ${item.question}`,
      item.answer,
    ]),
    `Your account page is ${absoluteUrl("/account")}. Checkout needs a person in a browser; agents cannot buy on a user's behalf through the API.`,
    "## Terms",
    bullets([
      `[Pro License](${absoluteUrl("/legal/license")})`,
      `[Refund Policy](${absoluteUrl("/legal/refunds")})`,
      `[Terms of Service](${absoluteUrl("/legal/terms")})`,
    ]),
  ].join("\n\n")}\n`
}

function getProProductJsonLd() {
  return {
    "@type": "Product",
    "@id": absoluteUrl("/pricing#pro"),
    name: `${siteName} Pro`,
    description: proSummary,
    brand: { "@id": absoluteUrl("/#organization") },
    url: absoluteUrl("/pricing"),
    image: absoluteUrl("/hextaui-logo.png"),
    category: "Software > UI component library",
    offers: proPlanInfo.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: plan.price,
      priceCurrency: pricingCurrency,
      ...(plan.price < plan.listPrice
        ? { priceValidUntil: sale.endsAt.slice(0, 10) }
        : {}),
      availability: "https://schema.org/InStock",
      url: absoluteUrl("/pricing"),
      seller: { "@id": absoluteUrl("/#organization") },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: refundDays,
        merchantReturnLink: absoluteUrl("/legal/refunds"),
      },
    })),
  }
}

export {
  freePlan,
  getFeaturedBlocks,
  getPricingBlocks,
  getProProductJsonLd,
  getPricingMarkdown,
  indiaPrice,
  priceLabel,
  pricingCurrency,
  pricingQuestions,
  pricingUpdated,
  proIncludes,
  proPlanInfo,
  proSummary,
}
