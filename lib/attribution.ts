type VisitMetadata = { visit_ip: string; visit_ua: string }

const maxMetadataLength = 500

function visitMetadata(request: Request): VisitMetadata | undefined {
  const ip = request.headers.get("cf-connecting-ip")
  const userAgent = request.headers.get("user-agent")
  if (!ip || !userAgent || userAgent.length > maxMetadataLength) return
  return { visit_ip: ip, visit_ua: userAgent }
}

export { visitMetadata }
