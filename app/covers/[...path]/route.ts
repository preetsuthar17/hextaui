import { notFound } from "next/navigation"
import sharp from "sharp"

import { getCoverHref } from "@/lib/cover"
import { renderCover } from "@/lib/cover-art"
import { getCoverPaths } from "@/lib/cover-pages"

export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return getCoverPaths().map((path) => ({
    path: getCoverHref(path).slice("/covers/".length).split("/"),
  }))
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/covers/[...path]">
) {
  const { path } = await params
  const href = `/covers/${path.join("/")}`
  const page = getCoverPaths().find((item) => getCoverHref(item) === href)
  if (!page) notFound()

  const { pixels, width, height } = renderCover(page)
  const image = await sharp(pixels, { raw: { width, height, channels: 3 } })
    .webp({ quality: 90 })
    .toBuffer()

  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": "image/webp" },
  })
}
