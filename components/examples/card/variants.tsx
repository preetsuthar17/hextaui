import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function CardVariants() {
  return (
    <div className="grid w-full gap-4 sm:grid-cols-3">
      <Card size="sm">
        <CardHeader>
          <CardTitle>Default</CardTitle>
        </CardHeader>
        <CardContent>Content is raised inside a tray.</CardContent>
      </Card>
      <Card variant="plain" size="sm">
        <CardHeader>
          <CardTitle>Plain</CardTitle>
        </CardHeader>
        <CardContent>One soft fill for everything.</CardContent>
      </Card>
      <Card variant="muted" size="sm">
        <CardHeader>
          <CardTitle>Muted</CardTitle>
        </CardHeader>
        <CardContent>A solid fill for quiet sections.</CardContent>
      </Card>
    </div>
  )
}
