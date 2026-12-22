"use client"

import * as React from "react"
import { IconArrowRight, IconCheck } from "@tabler/icons-react"

import Link from "@/components/site/link"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useChrome } from "@/lib/i18n/chrome"
import { track } from "@/lib/track"
import { markWhatsNewSeen, type WhatsNewItem } from "@/lib/whats-new"

function WhatsNewDialog({ item, open }: { item: WhatsNewItem; open: boolean }) {
  const c = useChrome()
  const popup = React.useRef<HTMLDivElement>(null)
  const close = () => markWhatsNewSeen(item.id)

  return (
    <Dialog open={open} onOpenChange={(next) => next || close()}>
      <DialogContent ref={popup} initialFocus={popup}>
        <DialogHeader>
          <p className="text-sm font-medium text-brand-strong">
            {c("What’s new")}
          </p>
          <DialogTitle lang="en">{item.title}</DialogTitle>
          <DialogDescription lang="en">{item.body}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <ul lang="en" className="flex flex-col gap-2.5 text-sm text-pretty">
            {item.points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <IconCheck
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-brand-strong"
                />
                <span className="min-w-0">{point}</span>
              </li>
            ))}
          </ul>
        </DialogBody>
        <DialogFooter>
          <Link
            href={`/changelog#${item.id}`}
            className={buttonVariants({ variant: "outline" })}
            onClick={() => {
              track("Whats new opened", { id: item.id })
              close()
            }}
          >
            {c("Read the changelog")}
            <IconArrowRight
              data-icon="inline-end"
              className="rtl:-scale-x-100"
            />
          </Link>
          <Button onClick={close}>{c("Got it")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { WhatsNewDialog }
