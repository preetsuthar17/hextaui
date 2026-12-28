"use client"

import * as React from "react"
import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react"

import Link from "@/components/site/link"
import { useInViewOnce } from "@/components/site/use-in-view-once"
import { useMotionAllowed } from "@/components/site/use-motion-allowed"
import { Button } from "@/components/ui/button"

const HomeScene = React.lazy(() =>
  import("@/components/site/home-scenes").then((mod) => ({
    default: mod.HomeScene,
  }))
)

type LibraryTile = { slug: string; name: string; line: string }

function SceneTile({ tile, playing }: { tile: LibraryTile; playing: boolean }) {
  const [ref, inView] = useInViewOnce<HTMLLIElement>()

  return (
    <li ref={ref} data-scene={tile.slug} className="scene-tile">
      <div className="flex flex-col gap-1">
        <h3 className="text-lg/6 font-semibold tracking-tight">
          <Link href={`/docs/${tile.slug}`} className="scene-link">
            {tile.name}
          </Link>
        </h3>
        <p className="scene-line text-base/6 text-pretty">{tile.line}</p>
      </div>
      <div aria-hidden="true" inert className="scene-stage">
        {inView ? (
          <React.Suspense fallback={null}>
            <div className="motion-safe:animate-in motion-safe:animation-duration-300 motion-safe:fade-in-0">
              <HomeScene name={tile.slug} playing={playing} />
            </div>
          </React.Suspense>
        ) : null}
      </div>
    </li>
  )
}

function HomeLibrary({
  tiles,
  labels,
  children,
}: {
  tiles: LibraryTile[]
  labels: Record<"play" | "pause", string>
  children: React.ReactNode
}) {
  const listRef = React.useRef<HTMLUListElement>(null)
  const [paused, setPaused] = React.useState(false)
  const [onScreen, setOnScreen] = React.useState(false)
  const allowed = useMotionAllowed()

  React.useEffect(() => {
    const list = listRef.current
    if (!list) return
    const observer = new IntersectionObserver(([entry]) =>
      setOnScreen(entry.isIntersecting)
    )
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">{children}</div>
        <Button
          variant="secondary"
          size="icon"
          aria-label={paused ? labels.play : labels.pause}
          className="motion-reduce:hidden"
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? <IconPlayerPlay /> : <IconPlayerPause />}
        </Button>
      </div>
      <ul ref={listRef} className="scene-grid">
        {tiles.map((tile) => (
          <SceneTile
            key={tile.slug}
            tile={tile}
            playing={allowed && onScreen && !paused}
          />
        ))}
      </ul>
    </>
  )
}

export { HomeLibrary }
