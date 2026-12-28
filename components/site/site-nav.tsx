"use client"

import Link from "@/components/site/link"
import { IconBrightness } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import { KbdGroup } from "@/components/ui/kbd"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { getCoverHref } from "@/lib/cover"
import { getMomentPath } from "@/lib/home-moments"
import { useChrome } from "@/lib/i18n/chrome"

type SiteSection =
  "home" | "docs" | "components" | "blocks" | "resources" | "pricing"

type MenuLink = {
  label: string
  href: string
  description?: string
}

type Menu = {
  section: SiteSection
  label: string
  links: MenuLink[]
  feature: MenuLink & { art: string }
}

type PlainLink = { section: SiteSection; label: string; href: string }

function ThemeToggleTooltip({ onToggle }: { onToggle: () => void }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Toggle theme"
            onClick={onToggle}
          />
        }
      >
        <IconBrightness />
      </TooltipTrigger>
      <TooltipContent>
        Toggle theme
        <KbdGroup keys="d" size="sm" />
      </TooltipContent>
    </Tooltip>
  )
}

function MenuText({ link }: { link: MenuLink }) {
  const c = useChrome()

  return (
    <span className="flex min-w-0 flex-col gap-0.5">
      <span className="text-base/5 font-medium">{c(link.label)}</span>
      {link.description ? (
        <span className="text-pretty text-muted-foreground">
          {c(link.description)}
        </span>
      ) : null}
    </span>
  )
}

function MenuPanel({ menu }: { menu: Menu }) {
  return (
    <NavigationMenuContent className="w-[min(38rem,calc(100vw-2rem))]">
      <div className="grid grid-cols-[1fr_15rem] gap-2">
        <div className="flex flex-col">
          {menu.links.map((link) => (
            <NavigationMenuLink
              key={link.href}
              render={<Link href={link.href} />}
            >
              <span className="p-1">
                <MenuText link={link} />
              </span>
            </NavigationMenuLink>
          ))}
        </div>
        <NavigationMenuLink
          render={<Link href={menu.feature.href} />}
          className="relative items-end overflow-hidden"
        >
          <img
            src={getCoverHref(getMomentPath(menu.feature.art))}
            alt=""
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
          <span className="relative w-full rounded-sm bg-background p-3">
            <MenuText link={menu.feature} />
          </span>
        </NavigationMenuLink>
      </div>
    </NavigationMenuContent>
  )
}

function SiteNavMenu({
  menus,
  plainLinks,
  active,
  soloPrice,
}: {
  menus: Menu[]
  plainLinks: PlainLink[]
  active: SiteSection | null
  soloPrice: string
}) {
  const c = useChrome()

  return (
    <NavigationMenu
      aria-label={c("Main")}
      align="center"
      className="[&>[data-slot=navigation-menu-highlight]]:hidden"
    >
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link href={plainLinks[0].href} />}
            data-current={active === "components" ? "" : undefined}
            aria-current={active === "components" ? "page" : undefined}
          >
            {c(plainLinks[0].label)}
          </NavigationMenuLink>
        </NavigationMenuItem>
        {menus.map((menu) => (
          <NavigationMenuItem key={menu.section}>
            <NavigationMenuTrigger
              data-current={active === menu.section ? "" : undefined}
            >
              {c(menu.label)}
            </NavigationMenuTrigger>
            <MenuPanel menu={menu} />
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink
            render={<Link href={plainLinks[1].href} />}
            data-current={active === "pricing" ? "" : undefined}
            aria-current={active === "pricing" ? "page" : undefined}
          >
            {c(plainLinks[1].label)}
            <span className="site-nav-price">{soloPrice}</span>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export {
  SiteNavMenu,
  ThemeToggleTooltip,
  type Menu,
  type MenuLink,
  type PlainLink,
  type SiteSection,
}
