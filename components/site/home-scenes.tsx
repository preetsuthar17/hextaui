"use client"

import * as React from "react"
import {
  IconCalendar,
  IconCreditCard,
  IconSettings,
  IconShieldLock,
  IconUser,
} from "@tabler/icons-react"

import { Button, type ButtonStatus } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { NumberFlow } from "@/components/ui/number-flow"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"

type SceneProps = { playing: boolean }

function useSteps(durations: number[], playing: boolean, start = 0) {
  const [step, setStep] = React.useState(start)

  React.useEffect(() => {
    if (!playing) return
    const timer = setTimeout(
      () => setStep((step + 1) % durations.length),
      durations[step]
    )
    return () => clearTimeout(timer)
  }, [durations, playing, step])

  return step
}

const buttonStates: ButtonStatus[] = ["idle", "loading", "success"]
const buttonTimes = [1800, 1300, 1700]

function ButtonScene({ playing }: SceneProps) {
  const step = useSteps(buttonTimes, playing)

  return (
    <div className="scene-panel gap-4">
      <span className="text-base font-medium">Rename project</span>
      <Input defaultValue="Support agent" aria-label="Project name" />
      <div className="flex justify-end gap-2">
        <Button variant="ghost" size="lg">
          Cancel
        </Button>
        <Button size="lg" status={buttonStates[step]} successLabel="Saved">
          Save changes
        </Button>
      </div>
    </div>
  )
}

const tokenCounts = [128402, 129967, 134210, 141885, 156340]
const tokenLimit = 200000
const tokenTimes = [1600, 1600, 1600, 1600, 2400]

function NumberFlowScene({ playing }: SceneProps) {
  const step = useSteps(tokenTimes, playing)

  return (
    <div className="scene-panel gap-4">
      <span className="text-sm text-muted-foreground">Tokens this month</span>
      <NumberFlow
        value={tokenCounts[step]}
        className="text-5xl font-semibold tracking-tight"
      />
      <Progress
        value={(tokenCounts[step] / tokenLimit) * 100}
        aria-label="Tokens used"
      />
      <span className="text-sm text-muted-foreground">of 200,000 included</span>
    </div>
  )
}

const queries = ["", "s", "se", "set", "sett", "sett", "set", "se", "s"]
const queryTimes = [1500, 260, 220, 240, 2200, 90, 90, 90, 90]

function CommandScene({ playing }: SceneProps) {
  const step = useSteps(queryTimes, playing)

  return (
    <div data-flush="" className="scene-panel">
      <Command highlight>
        <CommandInput
          value={queries[step]}
          placeholder="Type a command or search…"
        />
        <CommandList>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <IconCalendar />
              Calendar
            </CommandItem>
            <CommandItem>
              <IconUser />
              Profile
            </CommandItem>
            <CommandItem>
              <IconCreditCard />
              Billing
            </CommandItem>
            <CommandItem>
              <IconSettings />
              Settings
            </CommandItem>
            <CommandItem>
              <IconShieldLock />
              Security settings
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  )
}

const code = "482916"
const codeTimes = [900, 240, 200, 260, 200, 220, 300, 1200, 2000]

function InputOTPScene({ playing }: SceneProps) {
  const step = useSteps(codeTimes, playing)

  return (
    <div className="scene-panel items-center gap-5 text-center">
      <span className="text-base font-medium">Check your email</span>
      <InputOTP
        length={6}
        variant="separate"
        animated
        readOnly
        value={code.slice(0, step)}
        status={step === 7 ? "loading" : step === 8 ? "success" : "idle"}
        aria-label="Verification code"
      >
        <InputOTPGroup>
          {Array.from(code, (_, index) => (
            <InputOTPSlot key={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <span className="text-sm text-muted-foreground">
        We sent a code to ada@example.com
      </span>
    </div>
  )
}

const rangeStart = new Date(2027, 1, 9)
const rangeEnds = [9, 10, 11, 12, 13, 17, 18, 19]
const rangeTimes = [900, 140, 140, 140, 200, 160, 160, 2400]

function CalendarScene({ playing }: SceneProps) {
  const step = useSteps(rangeTimes, playing, rangeEnds.length - 1)

  return (
    <div data-flush="" className="scene-panel items-center">
      <Calendar
        mode="range"
        month={rangeStart}
        today={rangeStart}
        selected={{
          from: rangeStart,
          to: new Date(2027, 1, rangeEnds[step]),
        }}
      />
    </div>
  )
}

const switchRows = [
  "Stream replies",
  "Ask before running tools",
  "Remember past chats",
  "Email me when it’s done",
]
const switchStates = [
  [true, true, false, false],
  [true, true, true, false],
  [true, true, true, true],
  [true, false, true, true],
  [true, true, true, true],
  [true, true, true, false],
]
const switchTimes = [1500, 900, 1400, 1100, 1300, 900]

function SwitchScene({ playing }: SceneProps) {
  const step = useSteps(switchTimes, playing)

  return (
    <div className="scene-panel gap-1">
      {switchRows.map((label, index) => (
        <div
          key={label}
          className="flex h-12 items-center justify-between gap-4 text-sm font-medium"
        >
          {label}
          <Switch checked={switchStates[step][index]} aria-label={label} />
        </div>
      ))}
    </div>
  )
}

const scenes: Record<string, React.ComponentType<SceneProps>> = {
  button: ButtonScene,
  "number-flow": NumberFlowScene,
  command: CommandScene,
  "input-otp": InputOTPScene,
  calendar: CalendarScene,
  switch: SwitchScene,
}

function HomeScene({ name, playing }: SceneProps & { name: string }) {
  const Scene = scenes[name]
  return Scene ? <Scene playing={playing} /> : null
}

export { HomeScene }
