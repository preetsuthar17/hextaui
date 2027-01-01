"use client"

import * as React from "react"
import * as MeterPrimitive from "@ui-sdk/react/meter"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

type ClassName<State> =
  string | ((state: State) => string | undefined) | undefined

function mergeClassName<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

const meterVariants = cva(
  "group/meter flex w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-2",
  {
    variants: {
      variant: {
        default: "[--meter-color:var(--color-primary)]",
        success: "[--meter-color:var(--color-success)]",
        warning: "[--meter-color:var(--color-warning)]",
        destructive: "[--meter-color:var(--color-destructive)]",
      },
      size: {
        sm: "[--meter-track:--spacing(1)]",
        default: "[--meter-track:--spacing(1.5)]",
        lg: "[--meter-track:--spacing(2.5)]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type MeterProps = React.ComponentProps<typeof MeterPrimitive.Meter> &
  VariantProps<typeof meterVariants>

function Meter({
  className,
  size = "default",
  variant = "default",
  ...props
}: MeterProps) {
  return (
    <MeterPrimitive.Meter
      data-size={size}
      data-variant={variant}
      className={mergeClassName(meterVariants({ size, variant }), className)}
      {...props}
    />
  )
}

function MeterLabel({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterLabel>) {
  return (
    <MeterPrimitive.MeterLabel
      className={mergeClassName(
        "min-w-0 flex-1 text-sm font-medium wrap-anywhere",
        className
      )}
      {...props}
    />
  )
}

function MeterValue({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterValue>) {
  return (
    <MeterPrimitive.MeterValue
      className={mergeClassName(
        "ms-auto shrink-0 text-sm text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

function MeterTrack({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterTrack>) {
  return (
    <MeterPrimitive.MeterTrack
      className={mergeClassName(
        "relative flex h-(--meter-track) w-full items-center overflow-hidden rounded-full bg-foreground/10 dark:bg-foreground/15 forced-colors:border",
        className
      )}
      {...props}
    />
  )
}

function MeterIndicator({
  className,
  ...props
}: React.ComponentProps<typeof MeterPrimitive.MeterIndicator>) {
  return (
    <MeterPrimitive.MeterIndicator
      className={mergeClassName(
        "h-full rounded-full bg-(--meter-color) transition-[width,background-color] duration-300 ease-spring motion-reduce:transition-none forced-colors:bg-[Highlight]",
        className
      )}
      {...props}
    />
  )
}

export {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
  meterVariants,
}
export type { MeterProps }
