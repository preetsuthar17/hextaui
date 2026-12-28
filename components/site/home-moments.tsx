"use client"

import * as React from "react"
import {
  IconChevronLeft,
  IconChevronRight,
  IconPlayerPause,
  IconPlayerPlay,
} from "@tabler/icons-react"

import { useLoadSlot } from "@/components/site/block-card"
import { StagePanel, type StageBlock } from "@/components/site/home-preview"
import { TrackedLink } from "@/components/site/tracked-link"
import { useInViewOnce } from "@/components/site/use-in-view-once"
import { Button } from "@/components/ui/button"
import { getCoverHref } from "@/lib/cover"
import { getMomentPath } from "@/lib/home-moments"

const dwell = 6000

type Moment = StageBlock & { line: string; wide: boolean }

type MomentLabels = Record<"previous" | "next" | "play" | "pause", string>

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function MomentTile({ moment }: { moment: Moment }) {
  const [ref, inView] = useInViewOnce<HTMLLIElement>()
  const [granted, done] = useLoadSlot(inView)

  return (
    <li
      ref={ref}
      data-wide={moment.wide ? "" : undefined}
      className="moment-tile"
    >
      <img
        src={getCoverHref(getMomentPath(moment.name))}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <h3 className="relative">
        <span className="sr-only">{moment.line} </span>
        <TrackedLink
          href={`/blocks/${moment.name}`}
          event="Pro link clicked"
          eventProps={{ from: "home-moments", to: `/blocks/${moment.name}` }}
          className="inline-flex h-8 items-center gap-1 rounded-lg bg-background ps-3 pe-2 text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-focus-ring"
        >
          {moment.title}
          <IconChevronRight
            aria-hidden="true"
            className="size-3.5 text-muted-foreground rtl:-scale-x-100"
          />
        </TrackedLink>
      </h3>
      <StagePanel
        block={moment}
        visible={granted}
        onReady={done}
        className="min-h-0 flex-1 rounded-2xl"
        frameClassName=""
      />
    </li>
  )
}

function HomeMoments({
  moments,
  labels,
  children,
}: {
  moments: Moment[]
  labels: MomentLabels
  children: React.ReactNode
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const listRef = React.useRef<HTMLUListElement>(null)
  const hovered = React.useRef(false)
  const [active, setActive] = React.useState(0)
  const [playing, setPlaying] = React.useState(true)
  const [onScreen, setOnScreen] = React.useState(false)
  const current = moments[active]

  const offsetOf = (index: number) => {
    const list = listRef.current
    const tile = list?.children[index]
    if (!list || !tile) return 0
    const first = list.children[0]
    return (
      tile.getBoundingClientRect().left - first.getBoundingClientRect().left
    )
  }

  const goTo = React.useCallback(
    (index: number) => {
      const next = (index + moments.length) % moments.length
      listRef.current?.scrollTo({
        left: offsetOf(next),
        behavior: reducedMotion() ? "auto" : "smooth",
      })
    },
    [moments.length]
  )

  const onScroll = () => {
    const left = listRef.current?.scrollLeft ?? 0
    let nearest = 0
    moments.forEach((_, index) => {
      if (
        Math.abs(offsetOf(index) - left) < Math.abs(offsetOf(nearest) - left)
      ) {
        nearest = index
      }
    })
    setActive(nearest)
  }

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.4 }
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    if (!playing || !onScreen || reducedMotion()) return
    const timer = setInterval(() => {
      if (hovered.current || document.hidden) return
      if (listRef.current?.contains(document.activeElement)) {
        setPlaying(false)
        return
      }
      goTo(active + 1)
    }, dwell)
    return () => clearInterval(timer)
  }, [active, goTo, onScreen, playing])

  const step = (by: number) => {
    setPlaying(false)
    goTo(active + by)
  }

  return (
    <div ref={rootRef}>
      <div className="frame-width flex items-end justify-between gap-6">
        <p
          key={current.name}
          aria-hidden="true"
          className="marketing-heading flex min-h-[2.2em] items-end motion-safe:animate-in motion-safe:animation-duration-300 motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 sm:min-h-0 sm:items-center"
        >
          {current.line}
        </p>
        <div className="flex shrink-0 gap-1">
          <Button
            variant="secondary"
            size="icon"
            aria-label={labels.previous}
            className="max-sm:hidden"
            onClick={() => step(-1)}
          >
            <IconChevronLeft className="rtl:-scale-x-100" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label={playing ? labels.pause : labels.play}
            className="motion-reduce:hidden"
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <IconPlayerPause /> : <IconPlayerPlay />}
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label={labels.next}
            className="max-sm:hidden"
            onClick={() => step(1)}
          >
            <IconChevronRight className="rtl:-scale-x-100" />
          </Button>
        </div>
      </div>
      <ul
        ref={listRef}
        className="moment-strip"
        onScroll={onScroll}
        onPointerEnter={(event) => {
          hovered.current = event.pointerType === "mouse"
        }}
        onPointerLeave={() => {
          hovered.current = false
        }}
        onTouchStart={() => setPlaying(false)}
      >
        {moments.map((moment) => (
          <MomentTile key={moment.name} moment={moment} />
        ))}
        <li className="moment-end">{children}</li>
      </ul>
    </div>
  )
}

export { HomeMoments }
