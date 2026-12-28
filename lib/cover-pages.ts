import { blogSlugs, getBlogHref } from "@/lib/blog"
import { comparisons } from "@/lib/compare"
import { getMomentPath, homeMoments } from "@/lib/home-moments"

function getCoverPaths() {
  return [
    ...blogSlugs.map(getBlogHref),
    ...comparisons.map((page) => page.href),
    ...homeMoments.map(({ name }) => getMomentPath(name)),
  ]
}

export { getCoverPaths }
