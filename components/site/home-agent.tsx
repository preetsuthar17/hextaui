"use client"

import * as React from "react"
import {
  IconArrowUp,
  IconFileText,
  IconPlayerPause,
  IconPlayerPlay,
  IconRotateClockwise,
  IconSearch,
  IconTerminal2,
} from "@tabler/icons-react"
import { cn } from "cn"

import { type AgentResultLabels } from "@/components/site/home-agent-result"
import { HomeAgentResult } from "@/components/site/home-preview"
import { useMotionAllowed } from "@/components/site/use-motion-allowed"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { Spinner } from "@/components/ui/spinner"
import { getCoverHref } from "@/lib/cover"
import { getMomentPath } from "@/lib/home-moments"

type AgentText = Record<
  | "prompt"
  | "search"
  | "read"
  | "reply"
  | "project"
  | "detail"
  | "placeholder"
  | "play"
  | "pause"
  | "replay",
  string
>

const phaseTimes = [500, 700, 1200, 1100, 1400, 600, 700]

function AgentRow({
  shown,
  children,
}: {
  shown: boolean
  children: React.ReactNode
}) {
  return (
    <div data-shown={shown ? "" : undefined} className="agent-row">
      {children}
    </div>
  )
}

function AgentStep({
  phase,
  at,
  icon,
  children,
}: {
  phase: number
  at: number
  icon: React.ReactNode
  children: React.ReactNode
}) {
  const running = phase === at

  return (
    <AgentRow shown={phase >= at}>
      <Marker>
        <MarkerIcon>{running ? <Spinner /> : icon}</MarkerIcon>
        <MarkerContent>
          <span className={cn(running && "shimmer")}>{children}</span>
        </MarkerContent>
      </Marker>
    </AgentRow>
  )
}

function HomeAgent({
  text,
  command,
  resultLabels,
}: {
  text: AgentText
  command: string
  resultLabels: AgentResultLabels
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const typing = text.prompt.length
  const last = typing + phaseTimes.length
  const [step, setStep] = React.useState(last)
  const [armed, setArmed] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [onScreen, setOnScreen] = React.useState(false)
  const allowed = useMotionAllowed()
  const phase = step - typing
  const done = step === last

  if (allowed && !armed) {
    setArmed(true)
    setStep(0)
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
    if (done || !allowed || !onScreen || paused) return
    const delay = step === 0 ? 600 : step < typing ? 34 : phaseTimes[phase]
    const timer = setTimeout(() => setStep(step + 1), delay)
    return () => clearTimeout(timer)
  }, [allowed, done, onScreen, paused, phase, step, typing])

  return (
    <div ref={rootRef} className="agent-art">
      <img
        src={getCoverHref(getMomentPath("agent-todos"))}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="agent-window">
        <div className="flex h-8 items-center justify-between gap-4">
          <span className="truncate font-mono text-xs text-muted-foreground">
            ~/my-app
          </span>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={done ? text.replay : paused ? text.play : text.pause}
            className="motion-reduce:hidden"
            onClick={() => {
              if (done) {
                setStep(0)
                setPaused(false)
              } else {
                setPaused(!paused)
              }
            }}
          >
            {done ? (
              <IconRotateClockwise />
            ) : paused ? (
              <IconPlayerPlay />
            ) : (
              <IconPlayerPause />
            )}
          </Button>
        </div>
        <AgentRow shown={phase >= 1}>
          <Bubble align="end">
            <BubbleContent>{text.prompt}</BubbleContent>
          </Bubble>
        </AgentRow>
        <AgentStep phase={phase} at={2} icon={<IconSearch />}>
          {text.search}
        </AgentStep>
        <AgentStep phase={phase} at={3} icon={<IconFileText />}>
          {text.read}
        </AgentStep>
        <AgentStep phase={phase} at={4} icon={<IconTerminal2 />}>
          <span className="font-mono text-xs wrap-anywhere">{command}</span>
        </AgentStep>
        <AgentRow shown={phase >= 6}>
          <Bubble variant="ghost">
            <BubbleContent>{text.reply}</BubbleContent>
          </Bubble>
        </AgentRow>
        <div
          data-shown={phase >= 7 ? "" : undefined}
          inert={phase < 7}
          className="agent-row flex items-center justify-between gap-4 rounded-xl bg-muted p-4"
        >
          <span className="flex min-w-0 flex-col text-sm">
            <span className="truncate font-medium">{text.project}</span>
            <span className="text-muted-foreground">{text.detail}</span>
          </span>
          <HomeAgentResult labels={resultLabels} />
        </div>
        <div aria-hidden="true" className="agent-composer">
          <span className="min-w-0 flex-1 truncate">
            {phase < 1 && step > 0 ? (
              <span className="agent-caret">{text.prompt.slice(0, step)}</span>
            ) : (
              <span className="text-muted-foreground">{text.placeholder}</span>
            )}
          </span>
          <span
            data-ready={phase === 0 ? "" : undefined}
            className="agent-send"
          >
            <IconArrowUp className="size-4" />
          </span>
        </div>
      </div>
    </div>
  )
}

export { HomeAgent }
