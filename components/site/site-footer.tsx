import Image from "next/image"
import Link from "@/components/site/link"
import { IconBrandX } from "@tabler/icons-react"

import { legalPages } from "@/components/legal/legal-page"
import { CookieSettingsButton } from "@/components/site/cookie-consent"
import { FooterReveal } from "@/components/site/footer-reveal"
import { GithubLogo } from "@/components/site/github-logo"
import { LocaleSwitcher } from "@/components/site/locale-switcher"
import { Chrome } from "@/lib/i18n/chrome"

import { siteName, siteRepository } from "@/lib/site"

const groups = [
  {
    id: "footer-product",
    title: "Product",
    pages: [
      { href: "/docs", title: "Docs" },
      { href: "/components", title: "Components" },
      { href: "/blocks", title: "Blocks" },
      { href: "/pricing", title: "Pricing" },
      { href: "/changelog", title: "Changelog" },
    ],
  },
  {
    id: "footer-resources",
    title: "Resources",
    pages: [
      { href: "/blog", title: "Blog" },
      { href: "/compare", title: "Compare" },
      { href: "/docs/mcp", title: "MCP server" },
    ],
  },
  {
    id: "footer-company",
    title: "Company",
    pages: [
      { href: "/about", title: "About" },
      { href: "/contact", title: "Contact" },
    ],
  },
]

const socials = [
  { href: "https://twitter.com/preetsuthar17", label: "X", icon: IconBrandX },
  { href: siteRepository, label: "GitHub", icon: GithubLogo },
]

function SiteFooter() {
  return (
    <FooterReveal>
      <div className="frame-width pt-16 sm:pt-24">
        <div className="mx-auto flex w-full max-w-252 flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-start gap-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 self-start rounded-md font-display text-xl font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-focus-ring focus-visible:outline-hidden"
            >
              <Image
                src="/hextaui-logo.svg"
                alt=""
                width={24}
                height={24}
                unoptimized
                className="size-6"
              />
              {siteName}
            </Link>
            <p className="text-xs/[1.125rem] text-muted-foreground">
              © {new Date().getFullYear()} {siteName}.{" "}
              <Chrome>Open source under the MIT license.</Chrome>
            </p>
            <ul className="flex items-center gap-4">
              {socials.map((social) => (
                <li key={social.label} className="flex">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="site-footer-link site-footer-icon"
                  >
                    <social.icon aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:w-120">
            {groups.map((group) => (
              <nav
                key={group.id}
                aria-labelledby={group.id}
                className="flex flex-col gap-4"
              >
                <p id={group.id} className="text-sm text-muted-foreground">
                  <Chrome>{group.title}</Chrome>
                </p>
                <ul className="flex flex-col items-start gap-2.5">
                  {group.pages.map((page) => (
                    <li key={page.href}>
                      <Link href={page.href} className="site-footer-link">
                        <Chrome>{page.title}</Chrome>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-16 flex w-full max-w-252 flex-wrap items-center justify-between gap-x-4 gap-y-6 text-xs/[1.125rem] sm:mt-24">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            {legalPages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="site-footer-link site-footer-meta"
              >
                <Chrome>{page.title}</Chrome>
              </Link>
            ))}
            <CookieSettingsButton className="site-footer-link site-footer-meta cursor-pointer disabled:cursor-default" />
          </div>
          <LocaleSwitcher />
        </div>
      </div>
      <div aria-hidden="true" className="footer-wordmark">
        {siteName}
      </div>
    </FooterReveal>
  )
}

export { SiteFooter }
