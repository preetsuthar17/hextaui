"use client"

import { TrackedLink } from "@/components/site/tracked-link"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type StartKit = {
  id: string
  label: string
  blocks: { name: string; title: string }[]
}

function HomeStart({ label, kits }: { label: string; kits: StartKit[] }) {
  return (
    <Tabs defaultValue={kits[0].id} className="w-full items-center">
      <TabsList aria-label={label}>
        {kits.map((kit) => (
          <TabsTrigger key={kit.id} value={kit.id}>
            {kit.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="start-kits mt-7">
        {kits.map((kit) => (
          <TabsContent key={kit.id} value={kit.id} keepMounted>
            <ul className="start-kit marketing-display">
              {kit.blocks.map((block) => (
                <li key={block.name}>
                  <TrackedLink
                    href={`/blocks/${block.name}`}
                    event="Pro link clicked"
                    eventProps={{
                      from: "home-start",
                      to: `/blocks/${block.name}`,
                    }}
                  >
                    {block.title}
                  </TrackedLink>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  )
}

export { HomeStart, type StartKit }
