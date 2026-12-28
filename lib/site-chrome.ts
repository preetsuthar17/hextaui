type SiteChromeMode = "site" | "bare"

function getSiteChromeMode(pathname: string): SiteChromeMode {
  if (pathname.startsWith("/preview/")) return "bare"
  return "site"
}

export { getSiteChromeMode, type SiteChromeMode }
