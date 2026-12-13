import { umamiOrigin } from "@/lib/umami"

type Context = { request: Request }

// First-party proxy for Umami: /stats/script.js and the /stats/api/send endpoint it posts to.
const upstream: Record<string, string> = {
  "/stats/script.js": "/script.js",
  "/stats/api/send": "/api/send",
}

export async function onRequest({ request }: Context) {
  const path = upstream[new URL(request.url).pathname]
  if (!path) return new Response(null, { status: 404 })

  const headers = new Headers()
  for (const name of [
    "content-type",
    "user-agent",
    "accept-language",
    "x-umami-cache",
  ]) {
    const value = request.headers.get(name)
    if (value) headers.set(name, value)
  }
  // Umami looks up the visitor's location from this IP (CLIENT_IP_HEADER on the server).
  const ip = request.headers.get("cf-connecting-ip")
  if (ip) headers.set("x-visitor-ip", ip)

  const response = await fetch(new URL(path, umamiOrigin), {
    method: request.method,
    headers,
    body: request.method === "POST" ? request.body : undefined,
  })

  const out = new Headers(response.headers)
  out.delete("set-cookie")
  if (path === "/script.js") {
    out.set("cache-control", "public, max-age=3600")
  }
  return new Response(response.body, { status: response.status, headers: out })
}
