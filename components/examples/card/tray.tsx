"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
  type CardVariant,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function CardTray() {
  const [variant, setVariant] = React.useState<CardVariant>("default")

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-6">
      <ToggleGroup
        aria-label="Card style"
        value={[variant]}
        onValueChange={([next]) => {
          if (next) {
            setVariant(next as CardVariant)
          }
        }}
      >
        <ToggleGroupItem value="default">Tray</ToggleGroupItem>
        <ToggleGroupItem value="plain">Plain</ToggleGroupItem>
      </ToggleGroup>
      <Card variant={variant} size="sm" className="w-full">
        <CardContent>
          <div>
            <CardTitle>Workspace name</CardTitle>
            <CardDescription>Shown to everyone you invite.</CardDescription>
          </div>
          <Input aria-label="Workspace name" defaultValue="Acme Studio" />
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="ghost">Cancel</Button>
          <Button>Save</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
