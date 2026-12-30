import Link from "next/link"
import { ArrowDownIcon, ArrowUpRightIcon, MenuIcon } from "lucide-react"

import Mark, { Wordmark } from "@/components/brand/mark"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { site } from "@/lib/site"
import { externalLink } from "@/lib/utils"

// Two on-page sections and two destinations. The changelog is the
// repository's own — see site.ts — so it carries the page's external mark.
const links = [
  { label: "Features", href: "/#features" },
  { label: "Built for Mac", href: "/#mac" },
  { label: "Docs", href: site.docs },
  { label: "Changelog", href: site.changelog, external: true },
]

// A star glyph without a count: the repository is young, and a number that
// small would argue against the page rather than for it.
function GitHubGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={className}
    >
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3" />
    </svg>
  )
}

export default function Navbar() {
  return (
    // A flat bar across the top, the way a Mac app's toolbar sits: the page
    // scrolls under it, blurred, and a hairline marks where it ends.
    <header className="sticky top-0 z-50 border-b border-hair/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150">
      <nav
        aria-label="Main"
        className="container flex h-(--nav-height) items-center justify-between gap-6"
      >
        {/* flex, not block: an inline-flex link would sit on the text baseline
            and leave the strut's descender below it, riding a few px high. */}
        <div className="flex items-center">
          <a
            href="#main-content"
            aria-label={`${site.name} home`}
            className="inline-flex rounded-md focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:outline-none"
          >
            <Wordmark />
          </a>
        </div>

        <div className="flex items-center justify-end gap-1 md:gap-2">
          <ul className="me-2 hidden items-center gap-7 text-sm text-dim lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  link={link}
                  className="inline-flex items-center gap-1 rounded-sm whitespace-nowrap transition-colors duration-200 hover:text-ink focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:outline-none"
                >
                  {link.label}
                  {link.external && (
                    <ArrowUpRightIcon className="size-3 text-dim/60" />
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="hidden text-ink sm:flex"
          >
            <a href={site.repo} {...externalLink("GitHub")}>
              <GitHubGlyph className="size-4" />
              GitHub
            </a>
          </Button>
          <Button asChild size="sm">
            <a href={site.download}>Download</a>
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Open menu"
                className="lg:hidden"
              >
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <Mark className="h-6 w-9" />
              </SheetHeader>

              {/* The install one-liner is too long to set in a 280px drawer,
                  so this links down to it rather than reprinting it badly. */}
              <ul className="flex flex-col px-4">
                {[...links, { label: "Install", href: "/#install" }].map(
                  (link) => (
                    <li key={link.href} className="border-b border-hair">
                      <SheetClose asChild>
                        <NavLink
                          link={link}
                          className="flex items-center gap-2 py-4 font-display text-2xl font-semibold tracking-[-0.03em]"
                        >
                          {link.label}
                          {"external" in link && link.external && (
                            <ArrowUpRightIcon className="size-4 text-dim" />
                          )}
                        </NavLink>
                      </SheetClose>
                    </li>
                  )
                )}
              </ul>

              <div className="mt-8 flex flex-col gap-2 px-4">
                <SheetClose asChild>
                  <Button asChild>
                    <a href={site.download}>
                      Download the DMG
                      <ArrowDownIcon data-icon="inline-end" />
                    </a>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild variant="secondary">
                    <a href={site.repo} {...externalLink("GitHub")}>
                      GitHub
                      <ArrowUpRightIcon data-icon="inline-end" />
                    </a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}

// A hash stays an anchor; a route goes through next/link so the docs are
// prefetched and arrive without a reload; anything off-site announces itself.
function NavLink({
  link,
  className,
  children,
  ...props
}: {
  link: { label: string; href: string; external?: boolean }
} & React.ComponentProps<"a">) {
  if (link.external) {
    return (
      <a
        href={link.href}
        className={className}
        {...externalLink(link.label)}
        {...props}
      >
        {children}
      </a>
    )
  }

  if (link.href.startsWith("/")) {
    return (
      <Link href={link.href} className={className} {...props}>
        {children}
      </Link>
    )
  }

  return (
    <a href={link.href} className={className} {...props}>
      {children}
    </a>
  )
}
