import type { Metadata, Viewport } from "next"

import "./globals.css"
import { fontDisplay, fontMono, fontSans } from "./fonts"
import { DocsSearchProvider } from "@/components/docs/docs-search"
import { AnalyticsScript } from "@/components/site/analytics-script"
import { SiteFooter } from "@/components/site/site-footer"
import { CookieConsent } from "@/components/site/cookie-consent"
import { InAppBrowserPrompt } from "@/components/site/in-app-browser-prompt"
import { InlineScript } from "@/components/site/inline-script"
import { JsonLd } from "@/components/site/json-ld"
import { LazyToaster } from "@/components/site/lazy-toaster"
import { SiteChrome, SiteFrame } from "@/components/site/site-chrome"
import { SiteHeader } from "@/components/site/site-header"
import { WebMcp } from "@/components/site/web-mcp"
import { WhatsNew } from "@/components/site/whats-new"
import { ThemeProvider } from "@/components/theme-provider"
import {
  siteAuthor,
  siteAuthorUrl,
  siteName,
  siteMetaDescription,
  siteThemeColor,
  siteTitle,
  siteTwitter,
  siteUrl,
} from "@/lib/site"
import { changelog } from "@/lib/changelog"
import { docsComponents, docsHooks, docsUtilities } from "@/lib/docs"
import { getGithubStars } from "@/lib/github"
import { siteJsonLd } from "@/lib/structured-data"
import { cn } from "@/lib/utils"
import { pickWhatsNew } from "@/lib/whats-new"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s — ${siteName}`,
  },
  description: siteMetaDescription,
  applicationName: siteName,
  keywords: [
    "HextaUI",
    "Hexta UI",
    "shadcn/ui",
    "React components",
    "Tailwind CSS",
    "UI components",
    "Base UI",
    "React component library",
    "accessible components",
    "Next.js components",
    "copy and paste components",
  ],
  authors: [{ name: siteAuthor, url: siteAuthorUrl }],
  creator: siteName,
  openGraph: {
    title: siteTitle,
    description: siteMetaDescription,
    url: "/",
    siteName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteMetaDescription,
    site: siteTwitter,
    creator: siteTwitter,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: siteThemeColor.light },
    { media: "(prefers-color-scheme: dark)", color: siteThemeColor.dark },
  ],
}

const componentSlugs = docsComponents.map((entry) => entry.slug)
const whatsNew = pickWhatsNew(changelog)
const hooksHref = `/docs/${docsHooks[0]?.slug ?? docsUtilities[0]?.slug}`

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const stars = await getGithubStars()

  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        "font-sans",
        fontSans.variable,
        fontDisplay.variable,
        fontMono.variable
      )}
    >
      <body>
        <JsonLd data={siteJsonLd()} />
        <ThemeProvider>
          <DocsSearchProvider>
            <SiteFrame>
              <SiteChrome>
                <SiteHeader
                  stars={stars}
                  componentSlugs={componentSlugs}
                  hooksHref={hooksHref}
                />
              </SiteChrome>
              <div className="site-content flex flex-1 flex-col">
                {children}
              </div>
              <SiteChrome>
                <SiteFooter />
              </SiteChrome>
            </SiteFrame>
          </DocsSearchProvider>
          <LazyToaster />
          <SiteChrome>
            <CookieConsent />
          </SiteChrome>
          <SiteChrome>
            <InAppBrowserPrompt />
            {whatsNew ? <WhatsNew item={whatsNew} /> : null}
          </SiteChrome>
        </ThemeProvider>
        <AnalyticsScript />
        <WebMcp />
      </body>
    </html>
  )
}
