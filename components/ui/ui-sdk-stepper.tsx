"use client"

import * as React from "react"
import * as StepperPrimitive from "@ui-sdk/react/stepper"
import { IconCheck } from "@tabler/icons-react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { buttonVariants } from "@/components/ui/button"

type ClassName<State> =
  string | ((state: State) => string | undefined) | undefined

function mergeClassName<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type StepperProps<T extends string = string> = React.ComponentProps<
  typeof StepperPrimitive.Stepper<T>
>

function Stepper<T extends string = string>({
  className,
  ...props
}: StepperProps<T>) {
  return (
    <StepperPrimitive.Stepper<T>
      className={mergeClassName(
        "group/stepper flex min-w-0 flex-col gap-6 [--stepper-indicator:--spacing(7)]",
        className
      )}
      {...props}
    />
  )
}

function StepperList({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperList>) {
  return (
    <StepperPrimitive.StepperList
      className={mergeClassName(
        "@container/stepper-list flex w-full min-w-0 data-[orientation=horizontal]:items-center data-[orientation=horizontal]:gap-3 data-[orientation=vertical]:flex-col",
        className
      )}
      {...props}
    />
  )
}

function StepperItem({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperItem>) {
  return (
    <StepperPrimitive.StepperItem
      className={mergeClassName(
        "group/stepper-item relative grid min-w-0 gap-x-3 data-[orientation=horizontal]:flex-1 data-[orientation=horizontal]:grid-cols-[auto_minmax(0,auto)_minmax(--spacing(4),1fr)] data-[orientation=horizontal]:grid-rows-[1fr_auto_auto_1fr] data-[orientation=horizontal]:items-center data-[orientation=horizontal]:last:flex-none data-[orientation=horizontal]:last:grid-cols-[auto_minmax(0,auto)] data-[orientation=horizontal]:data-current:flex-[1_0_auto] data-[orientation=horizontal]:data-current:grid-cols-[auto_auto_minmax(--spacing(4),1fr)] data-[orientation=horizontal]:data-current:last:grid-cols-[auto_auto] data-[orientation=vertical]:grid-cols-[var(--stepper-indicator)_minmax(0,1fr)] data-[orientation=vertical]:grid-rows-[var(--stepper-indicator)_auto]",
        className
      )}
      {...props}
    />
  )
}

function StepperTrigger({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperTrigger>) {
  return (
    <StepperPrimitive.StepperTrigger
      className={mergeClassName(
        "col-start-1 row-span-4 row-start-1 flex size-(--stepper-indicator) shrink-0 items-center justify-center rounded-full outline-none select-none after:absolute after:inset-0 after:rounded-md focus-visible:ring-3 focus-visible:ring-focus-ring data-[orientation=vertical]:row-span-1 pointer-coarse:after:-inset-y-1 data-disabled:cursor-not-allowed",
        className
      )}
      {...props}
    />
  )
}

function StepperIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperIndicator>) {
  return (
    <StepperPrimitive.StepperIndicator
      aria-hidden="true"
      className={mergeClassName(
        "group/stepper-indicator grid size-full place-items-center rounded-full bg-control text-xs font-medium text-muted-foreground tabular-nums inset-ring-(length:--hairline) inset-ring-control-edge transition-[background-color,color,box-shadow] duration-200 ease-out-quint data-complete:bg-primary data-complete:text-primary-foreground data-complete:inset-ring-transparent data-current:bg-background data-current:text-foreground data-current:ring-4 data-current:inset-ring-[1.5px] data-current:ring-primary/15 data-current:inset-ring-primary motion-reduce:transition-none forced-colors:border forced-colors:data-complete:bg-[Highlight] forced-colors:data-complete:text-[HighlightText] forced-colors:data-current:border-[Highlight] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5 [&>*]:[grid-area:1/1]",
        className
      )}
      {...props}
    >
      {(state) => (
        <>
          <span className="flex items-center justify-center transition-[opacity,scale] duration-200 ease-out-quint group-data-complete/stepper-indicator:scale-50 group-data-complete/stepper-indicator:opacity-0 motion-reduce:transition-none">
            {typeof children === "function" ? children(state) : children}
          </span>
          <IconCheck
            aria-hidden="true"
            stroke={2.5}
            className="scale-50 opacity-0 transition-[opacity,scale] duration-200 ease-out-quint group-data-complete/stepper-indicator:scale-100 group-data-complete/stepper-indicator:opacity-100 motion-reduce:transition-none"
          />
        </>
      )}
    </StepperPrimitive.StepperIndicator>
  )
}

function StepperTitle({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperTitle>) {
  return (
    <StepperPrimitive.StepperTitle
      className={mergeClassName(
        "col-start-2 row-start-2 min-w-0 truncate text-sm/5 font-medium text-foreground transition-colors duration-150 data-upcoming:text-muted-foreground data-[orientation=vertical]:row-start-1 data-[orientation=vertical]:self-center data-[orientation=vertical]:whitespace-normal data-[orientation=horizontal]:@max-lg/stepper-list:not-data-current:sr-only [@media(hover:hover)]:not-data-disabled:not-data-current:group-hover/stepper-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function StepperDescription({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperDescription>) {
  return (
    <StepperPrimitive.StepperDescription
      className={mergeClassName(
        "col-start-2 row-start-3 min-w-0 text-xs/5 text-muted-foreground data-[orientation=horizontal]:truncate data-[orientation=vertical]:row-start-2 data-[orientation=vertical]:pb-5 data-[orientation=vertical]:text-pretty data-[orientation=horizontal]:@max-2xl/stepper-list:hidden",
        className
      )}
      {...props}
    />
  )
}

function StepperSeparator({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperSeparator>) {
  return (
    <StepperPrimitive.StepperSeparator
      className={mergeClassName(
        "pointer-events-none rounded-full bg-border transition-[background-color] duration-300 ease-out-quint data-complete:bg-primary data-[orientation=horizontal]:col-start-3 data-[orientation=horizontal]:row-span-4 data-[orientation=horizontal]:row-start-1 data-[orientation=horizontal]:h-px data-[orientation=vertical]:col-start-1 data-[orientation=vertical]:row-start-2 data-[orientation=vertical]:my-1.5 data-[orientation=vertical]:min-h-5 data-[orientation=vertical]:w-px data-[orientation=vertical]:justify-self-center motion-reduce:transition-none forced-colors:bg-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

function StepperPanel({
  className,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperPanel>) {
  return (
    <StepperPrimitive.StepperPanel
      className={mergeClassName(
        "min-w-0 rounded-md text-sm outline-none focus-visible:ring-3 focus-visible:ring-focus-ring",
        className
      )}
      {...props}
    />
  )
}

const stepperButtonClassName =
  "data-disabled:pointer-events-none data-disabled:opacity-50"

function StepperPrevious({
  className,
  variant = "outline",
  size,
  shape,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperPrevious> &
  VariantProps<typeof buttonVariants>) {
  return (
    <StepperPrimitive.StepperPrevious
      className={mergeClassName(
        cn(buttonVariants({ variant, size, shape }), stepperButtonClassName),
        className
      )}
      {...props}
    />
  )
}

function StepperNext({
  className,
  variant = "default",
  size,
  shape,
  ...props
}: React.ComponentProps<typeof StepperPrimitive.StepperNext> &
  VariantProps<typeof buttonVariants>) {
  return (
    <StepperPrimitive.StepperNext
      className={mergeClassName(
        cn(buttonVariants({ variant, size, shape }), stepperButtonClassName),
        className
      )}
      {...props}
    />
  )
}

const createStepperController = StepperPrimitive.createStepperController

export {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
  createStepperController,
}
export type { StepperProps }
export type {
  StepperController,
  StepperItemState,
  StepperOrientation,
  StepperState,
  StepperStatus,
  StepperValueChangeReason,
} from "@ui-sdk/react/stepper"
