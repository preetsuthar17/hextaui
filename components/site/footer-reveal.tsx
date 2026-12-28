"use client"

import * as React from "react"

function showFocused(event: React.FocusEvent<HTMLElement>) {
  const content = event.currentTarget.parentElement?.previousElementSibling
  if (!content || !event.target.matches(":focus-visible")) return
  const covered =
    content.getBoundingClientRect().bottom -
    event.target.getBoundingClientRect().top
  if (covered > 0) window.scrollBy(0, covered + 24)
}

function FooterReveal({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const footer = ref.current
    if (!footer) return
    const observer = new ResizeObserver(() => {
      footer.parentElement?.style.setProperty(
        "--footer-height",
        `${footer.offsetHeight}px`
      )
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-footer-track">
      <footer
        ref={ref}
        onFocus={showFocused}
        className="site-footer bg-background text-foreground"
      >
        {children}
      </footer>
    </div>
  )
}

export { FooterReveal }
