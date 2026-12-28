"use client"

import * as React from "react"
import {
  IconBrandMeta,
  IconBrandOpenai,
  IconChevronDown,
} from "@tabler/icons-react"

import { IconClaude } from "@/components/docs/docs-page-actions"
import { burstConfetti } from "@/components/site/confetti"
import { useMotionAllowed } from "@/components/site/use-motion-allowed"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { getUpcomingWeekends, getWeekend } from "@/lib/weekend"

function IconGemini(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 24q0-2.49-.96-4.68-.93-2.19-2.55-3.81t-3.81-2.55Q2.49 12 0 12q2.49 0 4.68-.93 2.19-.96 3.81-2.58t2.55-3.81Q12 2.49 12 0q0 2.49.93 4.68.96 2.19 2.58 3.81t3.81 2.58Q21.51 12 24 12q-2.49 0-4.68.96-2.19.93-3.81 2.55t-2.58 3.81Q12 21.51 12 24" />
    </svg>
  )
}

const models = [
  { id: "ai", name: "AI" },
  { id: "claude", name: "Claude", icon: IconClaude },
  { id: "gpt", name: "GPT", icon: IconBrandOpenai },
  { id: "gemini", name: "Gemini", icon: IconGemini },
  { id: "llama", name: "Llama", icon: IconBrandMeta },
]

const words = ["ship", "model", "chat", "weekend"] as const
type Word = (typeof words)[number]

const remaining = [
  "Try the four live words",
  "Three to go",
  "Two to go",
  "One to go",
]

const weekendNames = ["This one", "Next one", "In 2 weeks", "In 3 weeks"]

const greeting = "Hello!"
const chatEnd = greeting.length + 1

const monthName = new Intl.DateTimeFormat("en", { month: "short" })
const monthDay = new Intl.DateTimeFormat("en", {
  month: "long",
  day: "numeric",
})

const noop = () => () => {}

function LiveHeadline({ title }: { title: string }) {
  const [shipped, setShipped] = React.useState(false)
  const [model, setModel] = React.useState(0)
  const [chat, setChat] = React.useState<number | null>(null)
  const [open, setOpen] = React.useState(false)
  const [picked, setPicked] = React.useState<Date | null>(null)
  const [used, setUsed] = React.useState<Word[]>([])
  const [seconds, setSeconds] = React.useState<number | null>(null)
  const startRef = React.useRef(0)
  const allowed = useMotionAllowed()
  const weekend = React.useSyncExternalStore(
    noop,
    () => getWeekend(new Date()).getTime(),
    () => null
  )
  const saturday = picked ?? (weekend === null ? null : new Date(weekend))
  const current = models[model]

  function mark(word: Word, origin: Element | null) {
    if (used.length === 0) startRef.current = performance.now()
    if (used.includes(word)) return
    const next = [...used, word]
    setUsed(next)
    if (next.length < words.length) return
    setSeconds(
      Math.max(1, Math.round((performance.now() - startRef.current) / 1000))
    )
    if (allowed && origin) burstConfetti(origin)
  }

  React.useEffect(() => {
    if (chat === null) return
    const delay = chat === 0 ? 900 : chat < greeting.length ? 60 : 1400
    const timer = setTimeout(
      () => setChat(chat + 1 === chatEnd ? null : chat + 1),
      delay
    )
    return () => clearTimeout(timer)
  }, [chat])

  const triggerRef = React.useRef<HTMLButtonElement>(null)

  return (
    <>
      <h1
        id="home-title"
        aria-label={title}
        className="marketing-display hero-title live-title text-balance"
      >
        Ship{" "}
        <button
          type="button"
          role="switch"
          aria-checked={shipped}
          aria-label="Ship it"
          className="live-ship"
          onClick={(event) => {
            setShipped(!shipped)
            if (!shipped) mark("ship", event.currentTarget)
          }}
        />{" "}
        your{" "}
        <button
          type="button"
          aria-label={`Model: ${current.name}. Change it`}
          data-model={current.id}
          className="live-word live-model"
          onClick={(event) => {
            setModel((model + 1) % models.length)
            mark("model", event.currentTarget)
          }}
        >
          <span className="live-stack">
            {models.map(({ id, name, icon: Icon }) => (
              <span key={id} data-shown={id === current.id ? "" : undefined}>
                {Icon ? <Icon /> : name}
              </span>
            ))}
          </span>
          <IconChevronDown aria-hidden="true" className="live-chevron" />
        </button>{" "}
        app’s{" "}
        <button
          type="button"
          aria-label="Send a message"
          className="live-word live-chat"
          onClick={(event) => {
            setChat(0)
            mark("chat", event.currentTarget)
          }}
        >
          <span className="live-stack">
            <span data-shown={chat === null ? "" : undefined}>chat UI</span>
            <span
              aria-hidden="true"
              data-shown={chat === 0 ? "" : undefined}
              className="live-dots"
            >
              <i />
              <i />
              <i />
            </span>
            {chat !== null && chat > 0 ? (
              <span aria-hidden="true" data-shown="">
                {greeting.slice(0, chat)}
                <span className="invisible">{greeting.slice(chat)}</span>
              </span>
            ) : null}
          </span>
        </button>{" "}
        this{" "}
        <Popover open={open} onOpenChange={setOpen}>
          <span
            data-picked={picked ? "" : undefined}
            className="live-word live-weekend"
          >
            <PopoverTrigger ref={triggerRef} aria-label="Pick the weekend">
              <span aria-hidden="true" className="live-day">
                <span>{saturday?.getDate()}</span>
              </span>
              weekend
            </PopoverTrigger>
          </span>
          <PopoverContent
            aria-label="Pick the weekend"
            className="w-(--anchor-width) p-2"
          >
            <div className="live-weekends">
              <div>
                {weekend === null
                  ? null
                  : getUpcomingWeekends(
                      new Date(weekend),
                      weekendNames.length
                    ).map(({ saturday: day, sunday }, index) => (
                      <button
                        key={day.getTime()}
                        type="button"
                        aria-label={`${weekendNames[index]}, ${monthDay.format(day)} to ${monthDay.format(sunday)}`}
                        aria-pressed={day.getTime() === saturday?.getTime()}
                        onClick={() => {
                          setPicked(day)
                          setOpen(false)
                          mark("weekend", triggerRef.current)
                        }}
                      >
                        <span className="live-month">
                          {monthName.format(day)}
                        </span>
                        <span className="live-dates">
                          {day.getDate()}–{sunday.getDate()}
                        </span>
                        <span className="live-when">{weekendNames[index]}</span>
                      </button>
                    ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </h1>
      <div className="live-progress">
        <span aria-hidden="true" className="flex gap-1.5">
          {words.map((word) => (
            <i
              key={word}
              data-word={word}
              data-used={used.includes(word) ? "" : undefined}
            />
          ))}
        </span>
        <span role="status">
          {seconds === null
            ? remaining[used.length]
            : `Shipped in ${seconds} ${seconds === 1 ? "second" : "seconds"}. The real one takes a weekend.`}
        </span>
      </div>
    </>
  )
}

export { LiveHeadline }
