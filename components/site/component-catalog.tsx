import { CatalogGrid } from "@/components/site/catalog-card"
import { ComponentCard } from "@/components/site/component-card"
import type { docsComponents } from "@/lib/docs"
import { entryNewUntil } from "@/lib/new-entries"

function ComponentCatalog({
  components,
}: {
  components: (typeof docsComponents)[number][]
}) {
  return (
    <CatalogGrid>
      {components.map((component) => (
        <ComponentCard
          key={component.slug}
          slug={component.slug}
          name={component.name}
          newUntil={entryNewUntil(component.slug)}
        />
      ))}
    </CatalogGrid>
  )
}

export { ComponentCatalog }
