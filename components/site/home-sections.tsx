import Link from "@/components/site/link"
import { IconCheck } from "@tabler/icons-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { DocsCopyButton } from "@/components/docs/docs-copy-button"
import {
  PlanAmount,
  ProLink,
  StartActions,
} from "@/components/site/hero-actions"
import { AgentGuides } from "@/components/site/agent-guides"
import { HomeAgent } from "@/components/site/home-agent"
import { HomeLibrary } from "@/components/site/home-library"
import { HomeMoments } from "@/components/site/home-moments"
import { HomeStart } from "@/components/site/home-start"
import { HomeWeekend } from "@/components/site/home-weekend"
import { TrackedButtonLink } from "@/components/site/tracked-button-link"
import { homeMoments } from "@/lib/home-moments"
import { JsonLd } from "@/components/site/json-ld"
import { docsComponents, docsHooks, docsUtilities } from "@/lib/docs"
import { getProBlock, proBlocks } from "@/lib/pro/catalog"
import { formatPrice, planPrice, proPlans, refundDays } from "@/lib/pro/pricing"
import { T, t } from "@/lib/i18n/rich"
import { absoluteUrl } from "@/lib/site"
import { faqPageJsonLd } from "@/lib/structured-data"

const linkClassName =
  "rounded-sm text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-150 outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-focus-ring motion-reduce:transition-none"

const libraryCount =
  docsComponents.length + docsHooks.length + docsUtilities.length

const libraryTiles = [
  {
    slug: "button",
    name: "Button",
    line: "Shows loading, done and failed by itself.",
  },
  {
    slug: "number-flow",
    name: "Number Flow",
    line: "Rolls each digit to its next value.",
  },
  {
    slug: "command",
    name: "Command",
    line: "Highlights matches while you type.",
  },
  {
    slug: "input-otp",
    name: "Input OTP",
    line: "Checks the code and shows the result.",
  },
  {
    slug: "calendar",
    name: "Calendar",
    line: "Picks one day, several days or a range.",
  },
  {
    slug: "switch",
    name: "Switch",
    line: "Flips back if saving fails.",
  },
]

const weekendSteps = [
  { at: 0, time: "Friday, 6 pm", line: "An empty folder." },
  {
    at: 2,
    time: "Friday, 8 pm",
    line: "Chat Thread is in. Messages scroll and stay put.",
  },
  {
    at: 14,
    time: "Saturday, 8 am",
    line: "Prompt Input takes files, pasted text and commands.",
  },
  {
    at: 18,
    time: "Saturday, noon",
    line: "Replies stream in, and people can stop them.",
  },
  {
    at: 23,
    time: "Saturday, 5 pm",
    line: "Tool Calls ask before they run anything.",
  },
  { at: 39, time: "Sunday, 9 am", line: "Voice Mode is on." },
  { at: 44, time: "Sunday, 2 pm", line: "Your color, your logo." },
  { at: 48, time: "Sunday, 6 pm", line: "Shipped. The evening is yours." },
]

const startKits = [
  {
    id: "chat",
    label: "Chat app",
    blocks: [
      "chat-thread",
      "prompt-input",
      "chat-sidebar",
      "streaming",
      "models",
      "memory",
    ],
  },
  {
    id: "agent",
    label: "Coding agent",
    blocks: [
      "tool-calls",
      "diff-review",
      "agent-todos",
      "subagents",
      "test-results",
      "stack-trace",
    ],
  },
  {
    id: "saas",
    label: "SaaS account",
    blocks: [
      "settings",
      "billing",
      "team",
      "api-keys",
      "security",
      "integrations",
    ],
  },
  {
    id: "store",
    label: "Online store",
    blocks: [
      "storefront",
      "product-gallery",
      "cart",
      "checkout",
      "order-status",
      "reviews",
    ],
  },
]

const installCommand = `pnpm dlx shadcn@latest add ${absoluteUrl("/r/alert-dialog.json")}`

const connectCommand = `claude mcp add --transport http hextaui ${absoluteUrl("/mcp")}`

const proPrices = {
  solo: formatPrice(planPrice("solo")),
  team: formatPrice(planPrice("team")),
  seats: proPlans.team.seats,
}

const questions = [
  {
    question: "What is HextaUI?",
    answer: `An open-source React component library built on top of shadcn/ui and Base UI, with ${docsComponents.length} components, ${docsHooks.length} hooks and ${docsUtilities.length} utilities you add with the shadcn CLI, plus HextaUI Pro blocks.`,
  },
  {
    question: "Is it free for commercial use?",
    answer:
      "Yes. Components, hooks and utilities are licensed under the MIT License and free for personal and commercial work. Only the Pro blocks are paid.",
  },
  {
    question: "What do I need to use it?",
    answer:
      "A React 19 project with Tailwind CSS v4 and a components.json from the shadcn CLI. The CLI copies plain source files into your project, so any React setup that shadcn/ui supports works.",
  },
  {
    question: "Do I own the code?",
    answer:
      "Yes. The shadcn CLI copies the source into your project, so you can read it, change it and keep it, without waiting on a package update.",
  },
  {
    question: "How does it differ from shadcn/ui?",
    answer:
      "It keeps the shadcn/ui names, props and theme tokens, so it drops into the same project. On top of that, components handle their loading, error and empty states, animate with motion you can interrupt, and are built for the keyboard, screen readers, touch and right-to-left layouts.",
  },
  {
    question: "Does it use Radix or Base UI?",
    answer:
      "Base UI. Components sit on Base UI primitives for behavior and accessibility, with Tabler icons and Tailwind CSS v4 styles.",
  },
  {
    question: "What is HextaUI Pro?",
    answer: `Drop-in blocks that get your AI app’s chat UI shipped in days instead of weeks: complete screens such as a chat thread, tool calls, agent todos and voice mode, with streaming, retries and approvals already worked out, and account, settings and dashboard blocks next. It costs {solo} once for one developer, or {team} for a team of {seats}. It covers unlimited personal and commercial projects, includes every future block category and comes with a ${refundDays}-day refund. Prompt Input is free to try.`,
  },
  {
    question: "Who needs a Pro seat?",
    answer:
      "Solo covers one developer. Team covers up to {seats}, managed by email from your account, with one shared token allowed in CI. Clients and colleagues who only use the finished product don't need a seat.",
  },
  {
    question: "Can my AI assistant use it?",
    answer:
      "Yes. HextaUI runs a read-only MCP server and publishes llms.txt, so assistants like Claude Code and Cursor can look up components, props and examples while they write your code.",
  },
]

function PlanFacts({ facts }: { facts: string[] }) {
  return (
    <ul className="grid gap-3 text-base/6">
      {facts.map((fact) => (
        <li key={fact} className="flex gap-3">
          <IconCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          {fact}
        </li>
      ))}
    </ul>
  )
}

function HomeSections() {
  const soloFacts = [
    t("All {count} Pro blocks", { count: proBlocks.length }),
    t("Every block released later"),
    t("Unlimited commercial projects"),
    t("{days}-day refund", { days: refundDays }),
  ]
  const teamFacts = [
    t("Everything in Solo"),
    t("One invoice"),
    t("Add teammates by email"),
    t("Shared token for CI"),
  ]
  const moments = homeMoments.flatMap(({ name, line, wide }) => {
    const block = getProBlock(name)
    return block
      ? {
          name,
          title: t(block.title),
          free: Boolean(block.free),
          line: t(line),
          wide,
        }
      : []
  })

  return (
    <>
      <section aria-labelledby="home-pro" className="py-20 sm:py-32">
        <div className="frame-width">
          <h2
            id="home-pro"
            className="marketing-heading max-w-190 text-balance"
          >
            {t("A chat box takes an afternoon. Then people start using it.")}
          </h2>
          <p className="marketing-heading mt-8 mb-16 max-w-190 text-pretty text-muted-foreground sm:mt-10 sm:mb-24">
            {t(
              "Every moment after that needs a screen you haven’t built. We already built them."
            )}
          </p>
        </div>
        <HomeMoments
          moments={moments}
          labels={{
            previous: t("Previous"),
            next: t("Next"),
            play: t("Play"),
            pause: t("Pause"),
          }}
        >
          <p className="marketing-heading text-balance">
            {t("{count} blocks. One payment.", { count: proBlocks.length })}
          </p>
          <div className="flex flex-wrap gap-2">
            <ProLink from="home-moments" label={t("Get Pro")} />
            <TrackedButtonLink
              href="/blocks"
              event="Pro link clicked"
              eventProps={{ from: "home-moments", to: "/blocks" }}
              size="lg"
              variant="outline"
            >
              {t("See every block")}
            </TrackedButtonLink>
          </div>
        </HomeMoments>
      </section>

      <section
        aria-labelledby="home-components"
        className="frame-width pb-20 sm:pb-32"
      >
        <HomeLibrary
          tiles={libraryTiles.map(({ slug, name, line }) => ({
            slug,
            name,
            line: t(line),
          }))}
          labels={{ play: t("Play"), pause: t("Pause") }}
        >
          <h2 id="home-components" className="marketing-heading text-balance">
            {t("Free components underneath")}
          </h2>
          <p className="mt-4 max-w-140 text-base/6 text-pretty text-muted-foreground sm:text-lg/7">
            {t(
              "{count} components, hooks and utilities, open source and yours to edit. Loading, error and empty states are already handled.",
              { count: libraryCount }
            )}
          </p>
        </HomeLibrary>
        <div className="mt-8 flex justify-center sm:mt-12">
          <TrackedButtonLink
            href="/components"
            event="Components link clicked"
            eventProps={{ from: "home-components" }}
            size="lg"
            variant="secondary"
          >
            {t("Browse components")}
          </TrackedButtonLink>
        </div>
      </section>

      <section
        aria-labelledby="home-weekend"
        className="frame-width pb-20 sm:pb-32"
      >
        <h2 id="home-weekend" className="marketing-heading text-balance">
          {t("Your weekend, hour by hour")}
        </h2>
        <p className="mt-4 mb-8 max-w-140 text-base/6 text-pretty text-muted-foreground sm:mb-12 sm:text-lg/7">
          {t(
            "Drag the sun from Friday night to Sunday and watch the app come together."
          )}
        </p>
        <HomeWeekend
          steps={weekendSteps.map(({ at, time, line }) => ({
            at,
            time: t(time),
            line: t(line),
          }))}
          text={{
            slider: t("Time of the weekend"),
            prompt: t("Find me a table for four on Friday"),
            reply: t(
              "Osteria Nove has a quiet table by the window at 7:30. Want me to book it?"
            ),
            ask: t("Book Osteria Nove, 7:30 pm?"),
            deny: t("Deny"),
            allow: t("Allow"),
            placeholder: t("Ask anything"),
            live: t("Live"),
            friday: t("Fri"),
            saturday: t("Saturday"),
            sunday: t("Sunday"),
            play: t("Play"),
            pause: t("Pause"),
            replay: t("Replay"),
          }}
        />
      </section>

      <div className="home-band">
        <section
          aria-labelledby="home-agent"
          className="frame-width py-20 sm:py-32"
        >
          <div className="grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
            <div className="flex min-w-0 flex-col items-start">
              <h2 id="home-agent" className="marketing-display text-balance">
                {t("Your agent already knows it")}
              </h2>
              <p className="mt-6 max-w-120 text-base/6 text-pretty text-muted-foreground sm:text-lg/7">
                {t(
                  "Connect the MCP server and Claude Code, Cursor or VS Code reads the real docs before it writes code."
                )}
              </p>
              <div className="mt-8 flex w-full items-center gap-3 rounded-xl bg-panel py-2 ps-4 pe-2">
                <code className="min-w-0 flex-1 font-mono text-sm/6 wrap-anywhere">
                  {connectCommand}
                </code>
                <DocsCopyButton value={connectCommand} />
              </div>
              <AgentGuides
                label={t("Setup guides")}
                other={t("Other clients")}
              />
            </div>
            <HomeAgent
              command={installCommand}
              text={{
                prompt: t(
                  "Ask people to confirm before they delete a project."
                ),
                search: t("Searched the docs for “confirm before delete”"),
                read: t("Read the Alert Dialog docs"),
                reply: t("Done. Here it is, so you can try it."),
                project: t("Support agent"),
                detail: t("12 chats, 3 members"),
                placeholder: t("Ask for a change"),
                play: t("Play"),
                pause: t("Pause"),
                replay: t("Replay"),
              }}
              resultLabels={{
                trigger: t("Delete project"),
                title: t("Delete this project?"),
                detail: t("This is a demo, so nothing gets deleted."),
                cancel: t("Cancel"),
                confirm: t("Delete"),
              }}
            />
          </div>
        </section>

        <section
          aria-labelledby="home-pricing"
          className="frame-width grid gap-4 pb-20 sm:pb-32 lg:grid-cols-[5fr_3fr]"
        >
          <div className="price-solo dark">
            <div className="flex flex-col gap-6">
              <h2 id="home-pricing" className="price-title text-balance">
                <T>
                  Pro is <PlanAmount id="solo" />. Once.
                </T>
              </h2>
              <PlanFacts facts={soloFacts} />
            </div>
            <ProLink
              from="home-pricing"
              label={t("Get Pro")}
              className="h-11 self-start rounded-xl px-5 text-base"
            />
          </div>
          <div className="price-team">
            <div className="flex flex-col gap-6">
              <h3 className="marketing-heading text-balance">
                <T>
                  A team of {proPrices.seats} pays <PlanAmount id="team" />.
                </T>
              </h3>
              <PlanFacts facts={teamFacts} />
            </div>
            <TrackedButtonLink
              href="/pricing"
              event="Pro link clicked"
              eventProps={{ from: "home-pricing-team", to: "/pricing" }}
              size="lg"
              variant="secondary"
            >
              {t("Compare plans")}
            </TrackedButtonLink>
          </div>
        </section>

        <section
          aria-labelledby="home-faq"
          className="frame-width grid gap-x-16 gap-y-10 pb-20 sm:pb-32 lg:grid-cols-[2fr_3fr]"
        >
          <h2 id="home-faq" className="marketing-display text-balance">
            {t("Frequently asked questions")}
          </h2>
          <div className="home-faq">
            <Accordion
              variant="separated"
              defaultValue={[questions[0].question]}
            >
              {questions.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger>{t(item.question)}</AccordionTrigger>
                  <AccordionContent>
                    {t(item.answer, proPrices)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="mt-8 text-center text-base/6 text-muted-foreground">
              {t("Still have questions?")}{" "}
              <Link href="/contact" className={linkClassName}>
                {t("Contact us")}
              </Link>
            </p>
          </div>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@graph": [
                faqPageJsonLd(
                  "/",
                  questions.map((item) => ({
                    question: t(item.question),
                    answer: t(item.answer, proPrices),
                  }))
                ),
              ],
            }}
          />
        </section>
      </div>
      <section
        aria-labelledby="home-start"
        className="frame-width flex flex-col items-center pt-24 pb-28 sm:pt-52 sm:pb-52"
      >
        <h2
          id="home-start"
          className="marketing-display mb-8 text-center text-balance text-muted-foreground sm:mb-10"
        >
          {t("What are you building?")}
        </h2>
        <HomeStart
          label={t("What are you building?")}
          kits={startKits.map(({ id, label, blocks }) => ({
            id,
            label: t(label),
            blocks: blocks.flatMap((name) => {
              const block = getProBlock(name)
              return block ? [{ name, title: t(block.title) }] : []
            }),
          }))}
        />
        <p className="mt-12 mb-8 text-center text-lg/7 text-balance text-muted-foreground sm:mt-16">
          {t("Already built. Pay once and the code is yours.")}
        </p>
        <StartActions />
      </section>
    </>
  )
}

export { HomeSections }
