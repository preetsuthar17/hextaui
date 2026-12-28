"use client"

import * as React from "react"
import {
  IconArrowUp,
  IconCalendar,
  IconCheck,
  IconPaperclip,
  IconPlayerPause,
  IconPlayerPlay,
  IconRotateClockwise,
} from "@tabler/icons-react"

import { useMotionAllowed } from "@/components/site/use-motion-allowed"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"

type WeekendStep = { at: number; time: string; line: string }

type WeekendText = Record<
  | "slider"
  | "prompt"
  | "reply"
  | "ask"
  | "deny"
  | "allow"
  | "placeholder"
  | "live"
  | "friday"
  | "saturday"
  | "sunday"
  | "play"
  | "pause"
  | "replay",
  string
>

const end = 51
const hoursPerSecond = 6
const keySteps: Record<string, number> = {
  ArrowRight: 1,
  ArrowUp: 1,
  ArrowLeft: -1,
  ArrowDown: -1,
  PageUp: 6,
  PageDown: -6,
}

function WeekendPart({
  hour,
  at,
  className,
  children,
}: {
  hour: number
  at: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      data-shown={hour >= at ? "" : undefined}
      className={`weekend-part ${className ?? ""}`}
    >
      {children}
    </div>
  )
}

function HomeWeekend({
  text,
  steps,
}: {
  text: WeekendText
  steps: WeekendStep[]
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const skyRef = React.useRef<HTMLDivElement>(null)
  const [hour, setHour] = React.useState(end)
  const [armed, setArmed] = React.useState(false)
  const [playing, setPlaying] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [onScreen, setOnScreen] = React.useState(false)
  const allowed = useMotionAllowed()
  const running = playing && allowed && onScreen
  const clock = (18 + hour) % 24
  const night = clock >= 19.5 || clock < 6
  const step = steps.findLastIndex(({ at }) => hour >= at)
  const typed = Math.round(
    text.reply.length * Math.min(1, Math.max(0, (hour - 18) / 4))
  )

  if (allowed && !armed) {
    setArmed(true)
    setHour(0)
    setPlaying(true)
  }

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.5 }
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    skyRef.current?.style.setProperty("--at", String(hour / end))
  }, [hour])

  React.useEffect(() => {
    if (!running) return
    const timer = setTimeout(
      () => {
        const next = Math.min(end, hour + 0.25)
        setHour(next)
        if (next === end) setPlaying(false)
      },
      hour === 0 ? 700 : 250 / hoursPerSecond
    )
    return () => clearTimeout(timer)
  }, [hour, running])

  function seek(next: number) {
    setPlaying(false)
    setHour(Math.min(end, Math.max(0, next)))
  }

  return (
    <div ref={rootRef} className="weekend-stage">
      <div
        aria-hidden="true"
        data-brand={hour >= 44 ? "" : undefined}
        className="weekend-window"
      >
        <div className="flex h-6 items-center gap-2 text-sm">
          <span className="weekend-logo" />
          <span className="flex-1 truncate font-medium">my-app</span>
          <WeekendPart hour={hour} at={48} className="weekend-live">
            <IconCheck className="size-4" />
            {text.live}
          </WeekendPart>
        </div>
        <span
          data-shown={hour < 2 ? "" : undefined}
          className="weekend-empty font-mono text-sm"
        >
          ~/my-app
        </span>
        <WeekendPart hour={hour} at={2} className="weekend-sent">
          <Bubble align="end">
            <BubbleContent>{text.prompt}</BubbleContent>
          </Bubble>
        </WeekendPart>
        <WeekendPart hour={hour} at={18}>
          <Bubble variant="ghost">
            <BubbleContent>
              {text.reply.slice(0, typed)}
              <span className="invisible">{text.reply.slice(typed)}</span>
            </BubbleContent>
          </Bubble>
        </WeekendPart>
        <WeekendPart hour={hour} at={23} className="weekend-ask">
          <IconCalendar className="size-4 shrink-0" />
          <span className="min-w-0 flex-1 basis-40">{text.ask}</span>
          <span className="ms-auto flex gap-1.5">
            <span className="weekend-choice">{text.deny}</span>
            <span data-primary="" className="weekend-choice">
              {text.allow}
            </span>
          </span>
        </WeekendPart>
        <WeekendPart hour={hour} at={14} className="agent-composer">
          <IconPaperclip className="size-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1 truncate text-muted-foreground">
            {text.placeholder}
          </span>
          <WeekendPart hour={hour} at={39} className="weekend-voice">
            <i />
            <i />
            <i />
            <i />
            <i />
          </WeekendPart>
          <span data-ready="" className="agent-send">
            <IconArrowUp className="size-4" />
          </span>
        </WeekendPart>
      </div>
      <div className="flex w-full items-start gap-4">
        <div aria-hidden="true" className="weekend-steps">
          {steps.map(({ at, time, line }, index) => (
            <p key={at} data-shown={index === step ? "" : undefined}>
              <span className="font-medium">{time}</span>
              <span className="text-muted-foreground">{line}</span>
            </p>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={
            playing ? text.pause : hour === end ? text.replay : text.play
          }
          className="motion-reduce:hidden"
          onClick={() => {
            if (!playing && hour === end) setHour(0)
            setPlaying(!playing)
          }}
        >
          {playing ? (
            <IconPlayerPause />
          ) : hour === end ? (
            <IconRotateClockwise />
          ) : (
            <IconPlayerPlay />
          )}
        </Button>
      </div>
      <div className="w-full">
        <div
          ref={skyRef}
          data-night={night ? "" : undefined}
          data-held={held ? "" : undefined}
          className="weekend-sky"
        >
          <span aria-hidden="true" className="weekend-stars" />
          <span aria-hidden="true" className="weekend-orb">
            <i />
            <i />
          </span>
          <input
            type="range"
            min={0}
            max={end}
            step={0.25}
            value={hour}
            aria-label={text.slider}
            aria-valuetext={`${steps[step].time}. ${steps[step].line}`}
            onChange={(event) => seek(event.target.valueAsNumber)}
            onPointerDown={() => {
              setHeld(true)
              setPlaying(false)
            }}
            onPointerUp={() => setHeld(false)}
            onPointerCancel={() => setHeld(false)}
            onKeyDown={(event) => {
              const move = keySteps[event.key]
              if (!move) return
              event.preventDefault()
              seek(Math.round(hour) + move)
            }}
          />
        </div>
        <div aria-hidden="true" className="weekend-days">
          <span>{text.friday}</span>
          <span>{text.saturday}</span>
          <span>{text.sunday}</span>
        </div>
      </div>
    </div>
  )
}

export { HomeWeekend }
