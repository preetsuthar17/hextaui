import { cn } from "cn"

function PageColumn({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="frame-width">
      <div className={cn("mx-auto w-full max-w-252", className)}>
        {children}
      </div>
    </div>
  )
}

function PageSection({
  id,
  title,
  layout = "center",
  children,
}: {
  id: string
  title: string
  layout?: "center" | "start" | "split"
  children: React.ReactNode
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn(
        "mt-24 grid grid-cols-1 gap-8 sm:mt-32 sm:gap-10",
        layout === "split" && "lg:grid-cols-2"
      )}
    >
      <h2
        id={id}
        className={cn(
          "marketing-heading scroll-mt-20 text-balance",
          layout === "center" && "text-center"
        )}
      >
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export { PageColumn, PageSection }
