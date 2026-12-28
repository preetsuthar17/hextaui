"use client"

import * as React from "react"
import { cn } from "cn"

import { type AgentResultLabels } from "@/components/site/home-agent-result"
import { useLoadSlot } from "@/components/site/block-card"
import { TrackedLink } from "@/components/site/tracked-link"
import { useInViewOnce } from "@/components/site/use-in-view-once"
import { useChrome } from "@/lib/i18n/chrome"

const AgentResult = React.lazy(() =>
  import("@/components/site/home-agent-result").then((mod) => ({
    default: mod.AgentResult,
  }))
)

function HomeAgentResult({ labels }: { labels: AgentResultLabels }) {
  const [ref, inView] = useInViewOnce<HTMLDivElement>()

  return (
    <div ref={ref} className="flex h-8 items-center pointer-coarse:h-11">
      {inView ? (
        <React.Suspense fallback={null}>
          <AgentResult labels={labels} />
        </React.Suspense>
      ) : null}
    </div>
  )
}

type StageBlock = { name: string; title: string; free: boolean }

function StagePanel({
  block,
  visible,
  onReady,
  className = "h-108 sm:h-150",
  frameClassName = "sm:size-full sm:scale-100",
}: {
  block: StageBlock
  visible: boolean
  onReady?: () => void
  className?: string
  frameClassName?: string
}) {
  const c = useChrome()
  const [loaded, setLoaded] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)

  return (
    <div className={cn("preview-panel", className)}>
      {visible ? (
        <iframe
          src={`/preview/blocks/${block.name}?tile`}
          title={`${block.title} preview`}
          onLoad={() => {
            setLoaded(true)
            onReady?.()
          }}
          data-loaded={loaded ? "" : undefined}
          className={cn(
            "absolute top-0 left-0 size-[125%] origin-top-left scale-80 opacity-0 transition-opacity duration-300 ease-out-cubic data-loaded:opacity-100 motion-reduce:transition-none",
            frameClassName
          )}
        />
      ) : null}
      {engaged ? null : (
        <button
          type="button"
          onClick={() => setEngaged(true)}
          className="stage-engage"
        >
          <span>{c("Tap to try it")}</span>
        </button>
      )}
    </div>
  )
}

function HomeStage({
  blocks,
  from = "home-stage",
}: {
  blocks: StageBlock[]
  from?: string
}) {
  const c = useChrome()
  const [ref, inView] = useInViewOnce<HTMLDivElement>()
  const listRef = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(blocks[0]?.name ?? "")
  const [visited, setVisited] = React.useState(() => new Set([active]))
  const current = blocks.find((block) => block.name === active) ?? blocks[0]

  if (!current) return null

  const select = (index: number, focus = false) => {
    const name = blocks[index].name
    setActive(name)
    setVisited((previous) => new Set(previous).add(name))
    const tab = listRef.current?.children[index]
    if (!(tab instanceof HTMLElement)) return
    if (focus) tab.focus({ preventScroll: true })
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    tab.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: reduce.matches ? "auto" : "smooth",
    })
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"
    const index = blocks.findIndex((block) => block.name === active)
    const steps: Record<string, number> = {
      ArrowRight: rtl ? -1 : 1,
      ArrowLeft: rtl ? 1 : -1,
    }
    const step = steps[event.key]
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? blocks.length - 1
          : step === undefined
            ? -1
            : (index + step + blocks.length) % blocks.length
    if (next < 0) return
    event.preventDefault()
    select(next, true)
  }

  return (
    <div ref={ref}>
      <div className="flex min-w-0 justify-center">
        <div
          ref={listRef}
          role="tablist"
          aria-label={c("Live blocks")}
          className="stage-tabs"
          onKeyDown={onKeyDown}
        >
          {blocks.map((block, index) => (
            <button
              key={block.name}
              type="button"
              role="tab"
              id={`stage-tab-${block.name}`}
              aria-controls={`stage-panel-${block.name}`}
              aria-selected={block.name === active}
              tabIndex={block.name === active ? 0 : -1}
              onClick={() => select(index)}
              className="stage-tab"
            >
              {block.title}
            </button>
          ))}
        </div>
      </div>
      <div className="preview-tile mt-2">
        {blocks
          .filter((block) => visited.has(block.name))
          .map((block) => (
            <div
              key={block.name}
              role="tabpanel"
              id={`stage-panel-${block.name}`}
              aria-labelledby={`stage-tab-${block.name}`}
              hidden={block.name !== active}
            >
              <StagePanel block={block} visible={inView} />
            </div>
          ))}
        <TrackedLink
          href={`/blocks/${current.name}`}
          event="Pro link clicked"
          eventProps={{ from, to: `/blocks/${current.name}` }}
          className="preview-caption justify-between"
        >
          <span className="flex items-center gap-2">
            {current.title}
            <span className="text-xs font-normal">
              {current.free ? c("Free") : "Pro"}
            </span>
          </span>
          <span className="text-xs font-normal">{c("Open block")}</span>
        </TrackedLink>
      </div>
    </div>
  )
}

export { HomeAgentResult, HomeStage, StagePanel, type StageBlock }
