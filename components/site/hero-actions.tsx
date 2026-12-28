"use client"

import { IconArrowRight } from "@tabler/icons-react"
import { cn } from "cn"

import Link from "@/components/site/link"

import { buttonVariants } from "@/components/ui/button"
import { TrackedLink } from "@/components/site/tracked-link"
import { useChrome } from "@/lib/i18n/chrome"
import { usePlanOffer } from "@/lib/pro/use-sale"

function PlanAmount({ id }: { id: "solo" | "team" }) {
  const { price } = usePlanOffer(id)
  return <span className="tabular-nums">{price}</span>
}

const heroButton = "h-11 rounded-xl px-5 text-base"

function ProLink({
  from,
  label,
  className,
}: {
  from: string
  label: string
  className?: string
}) {
  return (
    <TrackedLink
      href="/pricing"
      event="Pro link clicked"
      eventProps={{ from, to: "/pricing" }}
      className={cn(buttonVariants({ size: "lg" }), className)}
    >
      {label}
    </TrackedLink>
  )
}

function HeroActions({ label, browse }: { label: string; browse: string }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Link
        href="/components"
        className={cn(buttonVariants({ size: "lg" }), heroButton)}
      >
        {browse}
      </Link>
      <TrackedLink
        href="/pricing"
        event="Pro link clicked"
        eventProps={{ from: "home-hero", to: "/pricing" }}
        className={cn(
          buttonVariants({ size: "lg", variant: "secondary" }),
          heroButton
        )}
      >
        {label}
        <IconArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
      </TrackedLink>
    </div>
  )
}

function StartActions() {
  const c = useChrome()

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <ProLink from="home-start" label={c("Get Pro")} className={heroButton} />
      <Link
        href="/docs/installation"
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          heroButton
        )}
        data-ml-goal="get_started_click"
      >
        {c("Get started")}
      </Link>
    </div>
  )
}

export { HeroActions, PlanAmount, ProLink, StartActions }
