import type { Metadata } from "next"
import { IconChevronDown } from "@tabler/icons-react"

import { DocsCode } from "@/components/docs/docs-content"
import { JsonLd } from "@/components/site/json-ld"
import { SubscribeForm } from "@/components/site/subscribe-form"

import {
  changelog,
  changelogGroups,
  type ChangelogEntry,
} from "@/lib/changelog"
import { metadataTitle, pageMetadata } from "@/lib/metadata"
import { pageJsonLd } from "@/lib/structured-data"

export const metadata: Metadata = pageMetadata({
  title: "Changelog",
  description:
    "Every HextaUI and HextaUI Pro release, newest first: new components and blocks, improvements and what was removed.",
  path: "/changelog",
})

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
})

function Code({ text }: { text: string }) {
  return text
    .split("`")
    .map((part, index) =>
      index % 2 ? <DocsCode key={index}>{part}</DocsCode> : part
    )
}

function Item({ text }: { text: string }) {
  const [, subject, rest] = text.match(/^([^:.`]{2,60}): (.+)$/) ?? []

  return (
    <li className="text-sm/6 text-pretty text-muted-foreground">
      {subject ? (
        <>
          <span className="font-medium text-foreground">{subject}</span>
          {": "}
        </>
      ) : null}
      <Code text={rest ?? text} />
    </li>
  )
}

function Entry({ entry }: { entry: ChangelogEntry }) {
  const groups = changelogGroups.flatMap(({ key, heading }) => {
    const items = entry[key]
    return items?.length ? [{ key, heading, items }] : []
  })
  const count = groups.reduce((total, group) => total + group.items.length, 0)
  const body = entry.body.map((paragraph) => (
    <p
      key={paragraph}
      className="text-base/7 text-pretty text-muted-foreground"
    >
      <Code text={paragraph} />
    </p>
  ))

  return (
    <article
      id={entry.date}
      className="scroll-mt-20 rounded-2xl bg-panel p-1 forced-colors:border"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 px-4 pt-3 pb-3">
        <h2 className="min-w-0 font-display text-lg/7 font-semibold tracking-tight text-balance">
          <a
            href={`#${entry.date}`}
            className="rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden"
          >
            {entry.title}
          </a>
        </h2>
        <time
          dateTime={entry.date}
          className="text-sm text-muted-foreground tabular-nums"
        >
          {dateFormat.format(new Date(entry.date))}
        </time>
      </header>
      <div className="flex flex-col gap-3 rounded-xl bg-raised p-4 shadow-raised forced-colors:border">
        {entry.highlights?.length ? (
          <ul className="flex list-disc flex-col gap-1.5 ps-5 text-base/7 text-pretty marker:text-muted-foreground">
            {entry.highlights.map((highlight) => (
              <li key={highlight}>
                <Code text={highlight} />
              </li>
            ))}
          </ul>
        ) : (
          body
        )}
      </div>
      <details className="group/changes">
        <summary className="flex h-10 cursor-pointer list-none items-center justify-between rounded-xl px-4 text-sm font-medium text-muted-foreground outline-none select-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden pointer-coarse:h-11 [&::-webkit-details-marker]:hidden">
          <span>
            {count === 1 ? "1 change" : `All ${count} changes`}
            <span className="sr-only"> in {entry.title}</span>
          </span>
          <IconChevronDown
            aria-hidden="true"
            className="size-4 transition-transform duration-150 ease-out-quint group-open/changes:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <div className="flex flex-col gap-5 rounded-xl bg-raised p-4 shadow-raised forced-colors:border">
          {entry.highlights?.length ? body : null}
          {groups.map(({ key, heading, items }) => (
            <section key={key} className="flex flex-col gap-2">
              <h3 className="text-sm font-medium">{heading}</h3>
              <ul className="flex list-disc flex-col gap-1.5 ps-5 marker:text-border">
                {items.map((item) => (
                  <Item key={item} text={item} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </details>
    </article>
  )
}

export default function Page() {
  return (
    <main className="mx-auto flex w-full max-w-260 flex-1 flex-col px-4 pt-12 pb-20 sm:pt-16 sm:pb-28">
      <JsonLd
        data={pageJsonLd({
          path: "/changelog",
          name: metadataTitle(metadata),
          description: String(metadata.description),
          breadcrumbs: [{ name: "Changelog", path: "/changelog" }],
          type: "WebPage",
        })}
      />
      <header>
        <h1 className="marketing-heading text-balance">Changelog</h1>
        <p className="marketing-lede mt-3 text-pretty text-muted-foreground">
          What shipped in HextaUI and HextaUI Pro.
        </p>
      </header>
      <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="lg:order-last">
          <div className="lg:sticky lg:top-20">
            <SubscribeForm />
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-4">
          {changelog.map((entry) => (
            <Entry key={entry.date} entry={entry} />
          ))}
        </div>
      </div>
    </main>
  )
}
