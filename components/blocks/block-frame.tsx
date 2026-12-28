"use client"

import * as React from "react"
import {
  IconArrowUpRight,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconDeviceTablet,
} from "@tabler/icons-react"
import { cn } from "cn"

import {
  CopyPromptButton,
  OpenInV0Link,
} from "@/components/blocks/block-actions"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const viewports = [
  { value: "desktop", label: "Desktop", icon: IconDeviceDesktop },
  { value: "tablet", label: "Tablet", icon: IconDeviceTablet },
  { value: "mobile", label: "Mobile", icon: IconDeviceMobile },
] as const

type Viewport = (typeof viewports)[number]["value"]

function BlockFrame({
  name,
  title,
  free,
  lazy,
}: {
  name: string
  title: string
  free?: boolean
  lazy?: boolean
}) {
  const [viewport, setViewport] = React.useState<Viewport>("desktop")
  const [loaded, setLoaded] = React.useState(false)
  const frame = React.useRef<HTMLIFrameElement>(null)
  const src = `/preview/blocks/${name}`

  React.useEffect(() => {
    const document = frame.current?.contentDocument
    if (document?.readyState === "complete" && document.URL !== "about:blank") {
      setLoaded(true)
    }
  }, [])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToggleGroup
          variant="outline"
          size="sm"
          aria-label="Preview size"
          value={[viewport]}
          onValueChange={(value) => {
            if (value.length > 0) setViewport(value[0] as Viewport)
          }}
          className="max-md:hidden"
        >
          {viewports.map(({ value, label, icon: Icon }) => (
            <ToggleGroupItem key={value} value={value} aria-label={label}>
              <Icon />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <div className="ms-auto flex flex-wrap items-center justify-end gap-1">
          <CopyPromptButton block={{ name, title, free }} />
          {free ? <OpenInV0Link name={name} /> : null}
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            aria-label="Open in new tab"
            render={<a href={src} target="_blank" rel="noreferrer" />}
          >
            <span className="max-sm:sr-only">Open in new tab</span>
            <IconArrowUpRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
      <div className="rounded-xl bg-stage p-1.5">
        <div
          className={cn(
            "relative isolate mx-auto h-150 w-full overflow-hidden rounded-(--frame-radius) [--frame-radius:calc(var(--radius-xl)-var(--spacing)*1.5)] transition-all duration-300 ease-out-quint motion-reduce:transition-none sm:h-200",
            viewport === "tablet" && "max-w-3xl",
            viewport === "mobile" && "max-w-sm"
          )}
        >
          {loaded ? null : (
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-1 flex flex-col items-center justify-center gap-2 bg-background text-sm text-muted-foreground motion-safe:animate-in motion-safe:delay-300 motion-safe:animation-duration-300 motion-safe:fade-in-0 motion-safe:fill-mode-backwards"
            >
              <Spinner size="sm" />
              Loading {title}
            </div>
          )}
          <iframe
            ref={frame}
            onLoad={() => setLoaded(true)}
            src={src}
            title={`${title} preview`}
            loading={lazy ? "lazy" : undefined}
            className="block size-full"
          />
        </div>
      </div>
    </div>
  )
}

export { BlockFrame }
