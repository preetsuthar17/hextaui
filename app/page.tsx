import type { Metadata } from "next"

import { CustomerLogos } from "@/components/site/customer-logos"
import { HeroActions } from "@/components/site/hero-actions"
import { InlineScript } from "@/components/site/inline-script"
import { HomeSections } from "@/components/site/home-sections"
import { HomeStage } from "@/components/site/home-preview"
import { LiveHeadline } from "@/components/site/live-headline"
import { arrivalScript } from "@/lib/arrival-script"
import { docsComponents } from "@/lib/docs"
import { getGithubStars } from "@/lib/github"
import { defaultLocale } from "@/lib/i18n/config"
import { getRequestLocale } from "@/lib/i18n/request"
import { t } from "@/lib/i18n/rich"
import { pageMetadata } from "@/lib/metadata"
import { siteName } from "@/lib/site"
import { getProBlock } from "@/lib/pro/catalog"

export const metadata: Metadata = pageMetadata({
  path: "/",
  aiSummary: `The ${siteName} home page: an open-source library of ${docsComponents.length} React components for shadcn/ui on Base UI and Tailwind CSS v4, plus ${siteName} Pro, paid blocks for AI chat, tool calls and app screens.`,
})

const stageBlockNames = [
  "chat-thread",
  "hexta-ai",
  "artifact",
  "diff-review",
  "subagents",
]

export default async function Page() {
  const stars = await getGithubStars()
  const stageBlocks = stageBlockNames
    .map((name) => getProBlock(name))
    .filter((block) => block !== undefined)
    .map(({ name, title, free }) => ({
      name,
      title: t(title),
      free: Boolean(free),
    }))

  return (
    <main className="flex flex-1 flex-col">
      <InlineScript html={arrivalScript} />
      <section
        aria-labelledby="home-title"
        className="frame-width relative flex flex-col items-center"
      >
        <div className="hero-copy relative flex w-full max-w-232 flex-col items-center gap-10 pt-20 text-center sm:gap-14 sm:pt-60">
          <div className="flex flex-col items-center">
            {getRequestLocale().locale === defaultLocale ? (
              <LiveHeadline
                title={t("Ship your AI app’s chat UI this weekend")}
              />
            ) : (
              <h1
                id="home-title"
                className="marketing-display hero-title text-balance"
              >
                {t("Ship your AI app’s chat UI this weekend")}
              </h1>
            )}
            <p className="hero-lede mt-6 text-lg/7 text-balance text-muted-foreground sm:mt-8 sm:text-xl/8">
              {t(
                "Streaming, tool calls, voice and agents, already built as shadcn/ui blocks."
              )}
            </p>
          </div>
          <HeroActions label={t("Get Pro")} stars={stars} />
        </div>
        <div className="hero-stage mt-24 w-full rounded-3xl bg-muted p-2 sm:mt-52 sm:rounded-4xl sm:p-6 lg:px-16 lg:pt-6 lg:pb-16 forced-colors:border">
          <h2 id="home-preview" className="sr-only">
            {t("Live previews")}
          </h2>
          <HomeStage blocks={stageBlocks} />
        </div>
        <div className="w-full pt-24 pb-10 sm:pt-40 sm:pb-20">
          <CustomerLogos size="lg" label={t("Used by developers at")} />
        </div>
      </section>
      <HomeSections />
    </main>
  )
}
