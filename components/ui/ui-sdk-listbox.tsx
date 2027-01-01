"use client"

import * as React from "react"
import * as ListboxPrimitive from "@ui-sdk/react/listbox"
import { IconCheck } from "@tabler/icons-react"
import { cn } from "cn"

type ClassName<State> =
  string | ((state: State) => string | undefined) | undefined

function mergeClassName<State>(base: string, className: ClassName<State>) {
  return typeof className === "function"
    ? (state: State) => cn(base, className(state))
    : cn(base, className)
}

type ListboxProps<
  T = string,
  Multiple extends boolean | undefined = false,
> = ListboxPrimitive.ListboxProps<T, Multiple>

function Listbox<T = string, Multiple extends boolean | undefined = false>(
  props: ListboxProps<T, Multiple>
) {
  return (
    <ListboxPrimitive.Listbox<T, Multiple>
      {...props}
      className={mergeClassName(
        "group/listbox flex w-full min-w-0 scroll-py-1 flex-col gap-px overflow-y-auto overscroll-contain rounded-lg bg-control p-1 text-sm text-foreground inset-ring-(length:--hairline) inset-ring-control-edge outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:inset-ring-ring data-[orientation=horizontal]:scroll-px-1 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:overflow-x-auto data-[orientation=horizontal]:overflow-y-hidden forced-colors:border data-disabled:cursor-not-allowed data-disabled:opacity-50",
        props.className
      )}
    />
  )
}

function ListboxItem<T = string>({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxItem<T>>) {
  return (
    <ListboxPrimitive.ListboxItem<T>
      className={mergeClassName(
        "group/listbox-item relative flex min-h-8 min-w-0 shrink-0 cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-start wrap-anywhere transition-[background-color,color,box-shadow] duration-150 ease-out-quint outline-none select-none [-webkit-tap-highlight-color:transparent] group-data-has-icons/listbox:not-data-has-icon:ps-8 group-data-readonly/listbox:cursor-default focus-visible:ring-2 focus-visible:ring-focus-ring group-focus-visible/listbox:data-highlighted:ring-2 group-focus-visible/listbox:data-highlighted:ring-focus-ring data-[selected]:bg-background data-[selected]:inset-ring-(length:--hairline) data-[selected]:inset-ring-control-edge motion-reduce:transition-none dark:data-[selected]:bg-control-active forced-colors:data-[selected]:outline-2 forced-colors:data-[selected]:-outline-offset-2 forced-colors:data-[selected]:outline-solid pointer-coarse:min-h-11 data-disabled:cursor-not-allowed data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [@media(hover:hover)]:not-data-disabled:not-data-[selected]:group-not-data-readonly/listbox:hover:bg-foreground/5",
        className
      )}
      {...props}
    />
  )
}

function ListboxItemIndicator({
  className,
  children = <IconCheck />,
  keepMounted = true,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxItemIndicator>) {
  return (
    <ListboxPrimitive.ListboxItemIndicator
      keepMounted={keepMounted}
      aria-hidden="true"
      className={mergeClassName(
        "ms-auto flex size-4 shrink-0 scale-50 items-center justify-center text-foreground opacity-0 transition-[opacity,scale] duration-150 ease-out-quint data-[selected]:scale-100 data-[selected]:opacity-100 motion-reduce:transition-none",
        className
      )}
      {...props}
    >
      {children}
    </ListboxPrimitive.ListboxItemIndicator>
  )
}

function ListboxItemIcon({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxItemIcon>) {
  return (
    <ListboxPrimitive.ListboxItemIcon
      aria-hidden="true"
      className={mergeClassName(
        "flex size-4 shrink-0 items-center justify-center text-muted-foreground group-data-[selected]/listbox-item:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function ListboxGroup({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxGroup>) {
  return (
    <ListboxPrimitive.ListboxGroup
      className={mergeClassName(
        "flex min-w-0 flex-col gap-px group-data-[orientation=horizontal]/listbox:flex-row",
        className
      )}
      {...props}
    />
  )
}

function ListboxGroupLabel({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxGroupLabel>) {
  return (
    <ListboxPrimitive.ListboxGroupLabel
      className={mergeClassName(
        "px-2 pt-2 pb-1 text-xs font-medium text-muted-foreground select-none",
        className
      )}
      {...props}
    />
  )
}

function ListboxSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ListboxPrimitive.ListboxSeparator>) {
  return (
    <ListboxPrimitive.ListboxSeparator
      className={mergeClassName(
        "mx-2 my-1 h-px shrink-0 bg-control-edge group-data-[orientation=horizontal]/listbox:mx-1 group-data-[orientation=horizontal]/listbox:my-2 group-data-[orientation=horizontal]/listbox:h-auto group-data-[orientation=horizontal]/listbox:w-px forced-colors:bg-[CanvasText]",
        className
      )}
      {...props}
    />
  )
}

const createListboxController = ListboxPrimitive.createListboxController

export {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIcon,
  ListboxItemIndicator,
  ListboxSeparator,
  createListboxController,
}
export type { ListboxProps }
export type {
  ListboxController,
  ListboxItemState,
  ListboxState,
  ListboxValueChangeReason,
} from "@ui-sdk/react/listbox"
