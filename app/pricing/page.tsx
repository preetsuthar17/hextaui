import type { Metadata } from "next"
import Link from "@/components/site/link"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CustomerLogos } from "@/components/site/customer-logos"
import { HomeStage } from "@/components/site/home-preview"
import { IndiaPriceNote, UpiActions } from "@/components/site/pricing-checkout"
import {
  PlanCheck,
  PricingPlans,
  type PricingPlan,
} from "@/components/site/pricing-plans"
import { JsonLd } from "@/components/site/json-ld"
import { PageColumn, PageSection } from "@/components/site/pricing-sections"
import { docsComponents, docsHooks, docsUtilities } from "@/lib/docs"
import { metadataTitle, pageMetadata } from "@/lib/metadata"
import {
  getFeaturedBlocks,
  getPricingBlocks,
  getProProductJsonLd,
  indiaPrice,
  pricingCurrency,
  pricingQuestions,
} from "@/lib/pricing-info"
import { blockSections } from "@/lib/pro/catalog"
import { formatPrice, planPrice, proPlans, refundDays } from "@/lib/pro/pricing"
import { faqPageJsonLd, pageJsonLd } from "@/lib/structured-data"

export const metadata: Metadata = pageMetadata({
  title: "Pricing",
  description: `HextaUI components are free under MIT. Pro blocks for AI products are one payment: Solo for ${formatPrice(planPrice("solo"))}, or a team of ${proPlans.team.seats} for ${formatPrice(planPrice("team"))}.`,
  path: "/pricing",
  markdown: "/pricing.md",
})

const linkClassName =
  "rounded-sm text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-150 outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-focus-ring motion-reduce:transition-none"

const libraryCount =
  docsComponents.length + docsHooks.length + docsUtilities.length
const blocks = getPricingBlocks()
const freeBlocks = blocks.filter((block) => block.free)
const featuredBlocks = getFeaturedBlocks()

const plans: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    audience: "For any project",
    features: [
      `${libraryCount} components, hooks and utilities`,
      ...freeBlocks.map((block) => `The ${block.title} block`),
      "MIT License",
      "Install with the shadcn CLI",
    ],
  },
  {
    id: "solo",
    name: proPlans.solo.name,
    audience: "For one developer",
    recommended: true,
    extends: "Everything in Free, plus",
    features: [
      `All ${blocks.length} Pro blocks`,
      "Every block released later",
      "AI SDK examples for chat and agent blocks",
      "Unlimited commercial projects",
    ],
  },
  {
    id: "team",
    name: proPlans.team.name,
    audience: `For up to ${proPlans.team.seats} developers`,
    extends: "Everything in Solo, plus",
    features: [
      `${proPlans.team.seats} developer seats`,
      "One invoice",
      "Add teammates by email",
      "Shared token for CI",
    ],
  },
]

type Cell = boolean | string

const comparison: { label: string; values: [Cell, Cell, Cell] }[] = [
  {
    label: "Components, hooks and utilities",
    values: [String(libraryCount), String(libraryCount), String(libraryCount)],
  },
  ...blockSections.map((section): (typeof comparison)[number] => {
    const count = String(section.blocks.length)
    const free = section.blocks.filter((block) => block.free)
    return {
      label: `${section.title} blocks`,
      values: [free.length > 0 && String(free.length), count, count],
    }
  }),
  { label: "Blocks released later", values: [false, true, true] },
  { label: "Commercial and client work", values: [true, true, true] },
  {
    label: "Developers",
    values: ["Anyone", "1", `Up to ${proPlans.team.seats}`],
  },
  { label: "Shared token for CI", values: [false, false, true] },
  {
    label: "Refund",
    values: [false, `${refundDays} days`, `${refundDays} days`],
  },
]

function CellValue({ value }: { value: Cell }) {
  if (value === true) {
    return (
      <>
        <PlanCheck />
        <span className="sr-only">Included</span>
      </>
    )
  }
  if (value === false) {
    return <span className="sr-only">Not included</span>
  }
  return <span className="text-muted-foreground">{value}</span>
}

export default function Page() {
  return (
    <main className="flex flex-1 flex-col">
      <JsonLd
        data={pageJsonLd({
          path: "/pricing",
          name: metadataTitle(metadata),
          description: String(metadata.description),
          breadcrumbs: [{ name: "Pricing", path: "/pricing" }],
          type: "WebPage",
          extra: [
            getProProductJsonLd(),
            faqPageJsonLd("/pricing", pricingQuestions),
          ],
        })}
      />
      <PageColumn className="pt-16 pb-24 sm:pt-24 sm:pb-32">
        <header className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
          <h1 id="pricing-title" className="marketing-display text-balance">
            Pay once. Ship faster.
          </h1>
          <p className="marketing-lede text-pretty text-muted-foreground">
            All {blocks.length} Pro blocks for one payment. No subscription, and
            a {refundDays}-day refund.
          </p>
        </header>

        <section aria-labelledby="pricing-plans" className="mt-12 sm:mt-14">
          <h2 id="pricing-plans" className="sr-only">
            Plans
          </h2>
          <PricingPlans plans={plans} />
          <div className="mt-8 flex flex-col items-center gap-4">
            <UpiActions />
            <p className="max-w-150 text-center text-sm text-pretty text-muted-foreground">
              Card prices are in {pricingCurrency}, before any sales tax.{" "}
              <IndiaPriceNote>{indiaPrice}</IndiaPriceNote>
              See the{" "}
              <Link href="/legal/license" className={linkClassName}>
                Pro License
              </Link>{" "}
              and{" "}
              <Link href="/legal/refunds" className={linkClassName}>
                Refund Policy
              </Link>
              .
            </p>
          </div>
        </section>

        <div className="mt-20 sm:mt-24">
          <CustomerLogos label="Used by developers at" />
        </div>

        <PageSection id="pricing-blocks" title="Try the real thing.">
          <HomeStage blocks={featuredBlocks} from="pricing-stage" />
          <p className="mt-6 text-center text-sm">
            <Link href="/blocks" className={linkClassName}>
              Browse all {blocks.length} blocks
            </Link>
          </p>
        </PageSection>

        <PageSection id="pricing-compare" title="Compare plans" layout="start">
          <div className="overflow-x-clip">
            <div className="-mx-2.5">
              <Table wrap size="sm">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-2/5">
                      <span className="sr-only">Feature</span>
                    </TableHead>
                    {plans.map((plan) => (
                      <TableHead key={plan.id} className="w-1/5">
                        <span className="text-base font-semibold text-foreground">
                          {plan.name}
                        </span>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {comparison.map((row) => (
                    <TableRow key={row.label}>
                      <TableHead scope="row">
                        <span className="block py-1.5">{row.label}</span>
                      </TableHead>
                      {row.values.map((value, index) => (
                        <TableCell key={plans[index].id}>
                          <span className="flex py-1.5 whitespace-nowrap">
                            <CellValue value={value} />
                          </span>
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </PageSection>

        <PageSection id="pricing-faq" title="FAQ" layout="split">
          <Accordion>
            {pricingQuestions.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </PageSection>
      </PageColumn>
    </main>
  )
}
