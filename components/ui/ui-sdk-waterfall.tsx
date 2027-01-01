"use client"

import * as React from "react"
import * as WaterfallPrimitive from "@ui-sdk/react/waterfall"
import { IconChevronRight } from "@tabler/icons-react"
import { cn } from "cn"

type ClassName<State> =
  string | ((state: State) => string | undefined) | undefined

function mergeClassName<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

function allRows(items: WaterfallPrimitive.WaterfallData) {
  const rows: WaterfallPrimitive.WaterfallDataItem[] = []
  const walk = (spans: WaterfallPrimitive.WaterfallData) => {
    for (const span of spans) {
      rows.push(span)
      if (span.children) walk(span.children)
    }
  }
  walk(items)
  return rows
}

function Waterfall({
  className,
  children,
  items,
  ...props
}: WaterfallPrimitive.WaterfallProps) {
  return (
    <WaterfallPrimitive.Waterfall
      items={items}
      className={mergeClassName(
        "group/waterfall relative flex w-full min-w-0 flex-col gap-px overflow-hidden text-sm text-foreground [--waterfall-cell:--spacing(16)] [--waterfall-label:--spacing(44)]",
        className
      )}
      {...props}
    >
      {children ??
        allRows(items).map((span) => (
          <WaterfallRow key={span.value} value={span.value}>
            <WaterfallRowHeader>
              {span.children && <WaterfallIndicator />}
              {span.label}
            </WaterfallRowHeader>
            <WaterfallBar />
          </WaterfallRow>
        ))}
    </WaterfallPrimitive.Waterfall>
  )
}

function WaterfallHeaderRow({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallHeaderRow>) {
  return (
    <WaterfallPrimitive.WaterfallHeaderRow
      className={mergeClassName(
        "flex h-9 min-w-0 items-stretch rounded-md bg-muted/60 text-xs font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function WaterfallColumnHeader({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallColumnHeader>) {
  return (
    <WaterfallPrimitive.WaterfallColumnHeader
      className={mergeClassName(
        "relative flex w-(--waterfall-cell) shrink-0 items-center justify-end px-2 first:w-(--waterfall-label) first:justify-start last:me-2 last:min-w-32 last:flex-1 last:justify-start last:px-0",
        className
      )}
      {...props}
    />
  )
}

function WaterfallAxis({
  className,
  children = (state) =>
    state.ticks.map((tick) => (
      <WaterfallTick key={tick.time} time={tick.time} />
    )),
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallAxis>) {
  return (
    <WaterfallPrimitive.WaterfallAxis
      className={mergeClassName("absolute inset-0", className)}
      {...props}
    >
      {children}
    </WaterfallPrimitive.WaterfallAxis>
  )
}

function tickEdge(position: number) {
  if (position < 8) return "translate-x-0"
  if (position > 92) return "-translate-x-full rtl:translate-x-full"
  return "-translate-x-1/2 rtl:translate-x-1/2"
}

function WaterfallTick({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallTick>) {
  return (
    <WaterfallPrimitive.WaterfallTick
      className={(state) =>
        cn(
          "absolute start-(--waterfall-tick) bottom-1.5 font-normal whitespace-nowrap tabular-nums",
          tickEdge(state.position),
          state.outside && "hidden",
          typeof className === "function" ? className(state) : className
        )
      }
      {...props}
    />
  )
}

function WaterfallMark({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallMark>) {
  return (
    <WaterfallPrimitive.WaterfallMark
      className={mergeClassName(
        "pointer-events-none absolute start-(--waterfall-mark) top-0 z-1 ps-1 pt-0.5 text-[10px] leading-none font-medium whitespace-nowrap text-warning after:absolute after:start-0 after:top-0 after:h-[999rem] after:w-px after:bg-warning/60 data-outside:hidden forced-colors:after:bg-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

function WaterfallRow({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallRow>) {
  return (
    <WaterfallPrimitive.WaterfallRow
      className={mergeClassName(
        "group/waterfall-row flex min-h-8 min-w-0 cursor-default items-stretch rounded-md outline-none select-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset data-[selected]:bg-muted forced-colors:data-[selected]:outline-2 forced-colors:data-[selected]:-outline-offset-2 forced-colors:data-[selected]:outline-solid pointer-coarse:min-h-11 [@media(hover:hover)]:not-data-[selected]:hover:bg-foreground/4",
        className
      )}
      {...props}
    />
  )
}

function WaterfallRowHeader({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallRowHeader>) {
  return (
    <WaterfallPrimitive.WaterfallRowHeader
      className={mergeClassName(
        "flex w-(--waterfall-label) min-w-0 shrink-0 items-center gap-1 ps-[calc((var(--waterfall-level)-1)*--spacing(4)+--spacing(2))] pe-2 font-mono text-xs whitespace-nowrap not-data-branch:ps-[calc((var(--waterfall-level)-1)*--spacing(4)+--spacing(7))] [&>:last-child:not([data-slot])]:truncate",
        className
      )}
      {...props}
    />
  )
}

function WaterfallIndicator({
  className,
  children = <IconChevronRight />,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallIndicator>) {
  return (
    <WaterfallPrimitive.WaterfallIndicator
      aria-hidden="true"
      className={mergeClassName(
        "flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-transform duration-200 ease-out-quint hover:text-foreground data-expanded:rotate-90 motion-reduce:transition-none rtl:-scale-x-100 rtl:data-expanded:-rotate-90 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    >
      {children}
    </WaterfallPrimitive.WaterfallIndicator>
  )
}

function WaterfallCell({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallCell>) {
  return (
    <WaterfallPrimitive.WaterfallCell
      className={mergeClassName(
        "flex w-(--waterfall-cell) shrink-0 items-center justify-end rounded-sm px-2 text-xs whitespace-nowrap text-muted-foreground tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset",
        className
      )}
      {...props}
    />
  )
}

function WaterfallBar({
  className,
  ...props
}: React.ComponentProps<typeof WaterfallPrimitive.WaterfallBar>) {
  return (
    <WaterfallPrimitive.WaterfallBar
      className={mergeClassName(
        "relative me-2 min-w-32 flex-1 rounded-sm outline-none before:absolute before:inset-y-2.5 before:start-(--waterfall-start) before:w-(--waterfall-size) before:min-w-0.5 before:rounded-[3px] before:bg-primary/55 before:transition-[inset-inline-start,width,background-color] before:duration-300 before:ease-out-quint focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-inset data-branch:before:bg-primary data-[selected]:before:bg-primary motion-reduce:before:transition-none forced-colors:before:bg-[Highlight] pointer-coarse:before:inset-y-4",
        className
      )}
      {...props}
    />
  )
}

const createWaterfallController = WaterfallPrimitive.createWaterfallController
const visibleWaterfallRows = WaterfallPrimitive.visibleWaterfallRows

export {
  Waterfall,
  WaterfallAxis,
  WaterfallBar,
  WaterfallCell,
  WaterfallColumnHeader,
  WaterfallHeaderRow,
  WaterfallIndicator,
  WaterfallMark,
  WaterfallRow,
  WaterfallRowHeader,
  WaterfallTick,
  createWaterfallController,
  visibleWaterfallRows,
}
export type {
  WaterfallController,
  WaterfallData,
  WaterfallDataItem,
  WaterfallProps,
} from "@ui-sdk/react/waterfall"
