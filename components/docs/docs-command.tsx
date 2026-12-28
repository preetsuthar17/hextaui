"use client"

import * as React from "react"
import { cn } from "cn"

import { DocsCopyButton } from "@/components/docs/docs-copy-button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  getCommand,
  packageManagers,
  type PackageCommandMode,
  type PackageManager,
} from "@/lib/package-manager"

const storageKey = "hextaui-package-manager"
const listeners = new Set<() => void>()

function readPackageManager(): PackageManager {
  try {
    const stored = localStorage.getItem(storageKey)
    return packageManagers.find((item) => item === stored) ?? "pnpm"
  } catch {
    return "pnpm"
  }
}

function writePackageManager(value: PackageManager) {
  try {
    localStorage.setItem(storageKey, value)
  } catch {}
  for (const listener of listeners) {
    listener()
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getPackageCommand(packages: string[], mode: PackageCommandMode) {
  return getCommand(readPackageManager(), packages, mode)
}

function DocsCommand({
  packages,
  mode = "add",
  className,
}: {
  packages: string[]
  mode?: PackageCommandMode
  className?: string
}) {
  const current = React.useSyncExternalStore(
    subscribe,
    readPackageManager,
    () => "pnpm" as const
  )
  const command = getCommand(current, packages, mode)

  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-1 rounded-xl bg-stage p-1.5",
        className
      )}
    >
      <pre
        tabIndex={0}
        className="no-scrollbar min-w-0 flex-1 scroll-fade-x overflow-x-auto overscroll-x-none rounded-md px-2.5 py-1 font-mono text-sm/6 outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden"
      >
        <code>{command}</code>
      </pre>
      <NativeSelect
        size="sm"
        aria-label="Package manager"
        value={current}
        onChange={(event) =>
          writePackageManager(event.currentTarget.value as PackageManager)
        }
        className="shrink-0"
      >
        {packageManagers.map((manager) => (
          <NativeSelectOption key={manager} value={manager}>
            {manager}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <DocsCopyButton
        value={command}
        label="Copy command"
        event="Copy command"
        eventProps={{ packages: packages.join(" "), mode, manager: current }}
      />
    </div>
  )
}

export { DocsCommand, getPackageCommand }
