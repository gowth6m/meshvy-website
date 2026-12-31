import type { Metadata } from "next"

import { pageMetadata } from "@/lib/metadata"

export type DocsEntry = {
  title: string
  href: string
  /** The line under the title on the page, and the card blurb on the index. */
  lede: string
  /** What goes in <meta name="description">, and nothing else. */
  description: string
}

export type DocsGroup = {
  title: string
  entries: DocsEntry[]
}

/*
  One tree, read by the sidebar, the breadcrumb, the page headers, the
  previous/next pager, the index cards and the sitemap. Adding a page here and
  dropping a file at its href is the whole job — nothing else lists them.
*/
export const docsNav: DocsGroup[] = [
  {
    title: "Getting started",
    entries: [
      {
        title: "Overview",
        href: "/docs",
        lede: "What OpenConvoy is, what it needs, and the three ideas the rest of these pages build on.",
        description:
          "OpenConvoy documentation: a multi-model workspace for your Mac, where the coordinator and every thread can run on a different model.",
      },
      {
        title: "Install",
        href: "/docs/install",
        lede: "One command, or the DMG. What it puts where, and how to check the build is really ours.",
        description:
          "Install OpenConvoy with the one-line script or the signed DMG, and verify the release yourself.",
      },
    ],
  },
  {
    title: "Concepts",
    entries: [
      {
        title: "Projects",
        href: "/docs/projects",
        lede: "A goal, folders, instructions and memory, and the coordinator you talk to about them.",
        description:
          "How an OpenConvoy project works: the coordinator, its folders, instructions and memory, and the Overview.",
      },
      {
        title: "Threads",
        href: "/docs/threads",
        lede: "One piece of work each, in its own worktree, with a checklist and a model picked for it.",
        description:
          "How OpenConvoy threads work: worktrees, checklists, decision cards, and how they report back to the coordinator.",
      },
      {
        title: "Models",
        href: "/docs/models",
        lede: "The five ways OpenConvoy runs a model, how to connect your accounts, and how a thread's model is chosen.",
        description:
          "Run OpenConvoy threads on Claude Code, Codex, Antigravity, Grok Build, or any model through the Anthropic, OpenAI, Gemini, xAI, OpenRouter or a local API.",
      },
    ],
  },
  {
    title: "Reference",
    entries: [
      {
        title: "Keyboard",
        href: "/docs/keyboard",
        lede: "Every shortcut in the app.",
        description: "OpenConvoy keyboard shortcuts.",
      },
      {
        title: "Updating",
        href: "/docs/updating",
        lede: "How OpenConvoy replaces itself, and how to take it off the machine without losing work.",
        description:
          "How OpenConvoy updates itself from GitHub Releases, and what the uninstaller does and refuses to do.",
      },
      {
        title: "Safety",
        href: "/docs/safety",
        lede: "What OpenConvoy does to your repositories, what the agents it runs may do, and how to limit them.",
        description:
          "What OpenConvoy does to a repository, what agents in a thread may do, and the setting that limits them.",
      },
    ],
  },
]

export const docsEntries = docsNav.flatMap((group) => group.entries)

export function findDocsEntry(href: string) {
  const entry = docsEntries.find((candidate) => candidate.href === href)
  if (!entry) throw new Error(`No docs entry for ${href} — add it to docsNav.`)
  return entry
}

/** The pages either side of this one, in sidebar order. */
export function docsPager(href: string) {
  const index = docsEntries.findIndex((entry) => entry.href === href)
  return {
    previous: index > 0 ? docsEntries[index - 1] : undefined,
    next: index < docsEntries.length - 1 ? docsEntries[index + 1] : undefined,
  }
}

/** The group a page belongs to, which is the middle crumb. */
export function docsGroupOf(href: string) {
  return docsNav.find((group) =>
    group.entries.some((entry) => entry.href === href)
  )
}

export function docsMetadata(href: string): Metadata {
  const entry = findDocsEntry(href)
  return pageMetadata({
    // The overview is "Docs", not "Docs · Overview".
    title: href === "/docs" ? "Docs" : `${entry.title} · Docs`,
    description: entry.description,
    path: href,
    markdown: `${href}.md`,
  })
}
