#!/usr/bin/env node
/*
  Markdown copies of the docs, for AI assistants and answer engines.

  Runs after `next build` (the "postbuild" script). It reads the HTML Next
  prerendered for each docs page, keeps only the article, turns it into
  markdown and writes:

    public/docs.md, public/docs/<page>.md   one file per docs page
    public/llms-full.txt                    every page and the FAQ, in one file

  /llms.txt itself is a route (src/app/llms.txt/route.ts) built from the same
  docs tree, so it is there in `next dev` too. These files are generated, so
  they are gitignored: the TSX pages stay the only place the docs are written.

  Vercel copies public/ after the build command has finished, so files written
  here are served like any other static file.
*/

import { mkdir, readFile, rm, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { gfm } from "@joplin/turndown-plugin-gfm"
import { parseHTML } from "linkedom"
import TurndownService from "turndown"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const appDir = path.join(root, ".next/server/app")
const publicDir = path.join(root, "public")

// The same order as src/lib/site.ts: an explicit URL, then Vercel's production
// domain. Locally the links still point at the live site, which is where a
// reader of these files should go.
const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "https://openconvoy.com"
).replace(/\/$/, "")

const turndown = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  emDelimiter: "*",
})
turndown.use(gfm)
// A <pre> with spans inside (CodeNode) is still one code block.
turndown.addRule("pre", {
  filter: (node) => node.nodeName === "PRE",
  replacement: (_content, node) =>
    `\n\n\`\`\`\n${node.textContent.replace(/\n+$/, "")}\n\`\`\`\n\n`,
})
// A definition list reads best as "**term**: detail" lines.
turndown.addRule("dl", {
  filter: ["dt"],
  replacement: (content) => `\n\n**${content.trim()}**`,
})
turndown.addRule("dd", {
  filter: ["dd"],
  replacement: (content) => `: ${content.trim()}`,
})

/** The docs pages, in sidebar order, read from the sitemap the build wrote. */
async function docsPaths() {
  const xml = await readFile(path.join(appDir, "sitemap.xml.body"), "utf8")
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .filter((pathname) => pathname === "/docs" || pathname.startsWith("/docs/"))
}

function htmlFileFor(pathname) {
  return path.join(appDir, `${pathname.replace(/^\//, "")}.html`)
}

/** Strip what only makes sense on screen, and make every link absolute. */
function clean(container, document) {
  for (const node of container.querySelectorAll(
    "svg, button[aria-label], script, style, .sr-only, [aria-hidden='true']"
  ))
    node.remove()

  // A row of badges is one line of facts, not words run together.
  for (const row of new Set(
    [...container.querySelectorAll("[data-slot='badge']")].map(
      (badge) => badge.parentNode
    )
  )) {
    const line = document.createElement("p")
    line.textContent = [...row.querySelectorAll("[data-slot='badge']")]
      .map((badge) => badge.textContent.trim())
      .join(" · ")
    row.replaceWith(line)
  }

  // An alert's title is a bold lead-in, not a paragraph of its own.
  for (const title of container.querySelectorAll("[data-slot='alert-title']")) {
    const strong = document.createElement("strong")
    strong.textContent = title.textContent.trim()
    const line = document.createElement("p")
    line.appendChild(strong)
    title.replaceWith(line)
  }

  // Tabs: each panel gets its tab's label as a heading, and the tab bar goes.
  for (const panel of container.querySelectorAll("[role='tabpanel']")) {
    const trigger = container.querySelector(
      `#${CSS_escape(panel.getAttribute("aria-labelledby") ?? "")}`
    )
    if (trigger) {
      const heading = document.createElement("h3")
      heading.textContent = trigger.textContent.trim()
      panel.parentNode.insertBefore(heading, panel)
    }
  }
  for (const list of container.querySelectorAll("[role='tablist']"))
    list.remove()

  for (const link of container.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href")
    if (href.startsWith("/")) link.setAttribute("href", `${siteUrl}${href}`)
  }
}

// linkedom has no CSS.escape; Radix ids only need ":" escaped.
function CSS_escape(id) {
  return id.replace(/([:.[\]#])/g, "\\$1")
}

function tidy(markdown) {
  return markdown
    .replace(/\u00a0/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

async function docsPage(pathname) {
  const html = await readFile(htmlFileFor(pathname), "utf8")
  const { document } = parseHTML(html)
  const prose = document.querySelector(".docs-prose")
  if (!prose) throw new Error(`No .docs-prose in ${pathname}`)

  const header = prose.parentNode.querySelector("header")
  const title = header.querySelector("h1").textContent.trim()
  const lede = header.querySelector("p")?.textContent.trim() ?? ""
  const description =
    document
      .querySelector("meta[name='description']")
      ?.getAttribute("content") ?? ""

  clean(prose, document)
  const body = tidy(turndown.turndown(prose.innerHTML))
  return { pathname, title, lede, description, body }
}

/** The home page's summary and FAQ, read from the same HTML a visitor gets. */
async function home() {
  const html = await readFile(path.join(appDir, "index.html"), "utf8")
  const { document } = parseHTML(html)
  return {
    summary:
      document
        .querySelector("meta[name='description']")
        ?.getAttribute("content") ?? "",
    questions: [...document.querySelectorAll("#faq details")].map((item) => ({
      question: item.querySelector("summary").textContent.trim(),
      answer: item.querySelector("p").textContent.trim(),
    })),
  }
}

function pageMarkdown(page) {
  return tidy(
    [
      `# ${page.title}`,
      `> ${page.lede}`,
      `Source: ${siteUrl}${page.pathname}`,
      page.body,
    ].join("\n\n")
  )
}

async function main() {
  const pages = await Promise.all((await docsPaths()).map(docsPage))
  const { summary, questions } = await home()

  // Old copies first, so a page taken out of the docs does not linger.
  await rm(path.join(publicDir, "docs"), { recursive: true, force: true })
  await mkdir(path.join(publicDir, "docs"), { recursive: true })

  for (const page of pages) {
    await writeFile(
      path.join(publicDir, `${page.pathname.replace(/^\//, "")}.md`),
      `${pageMarkdown(page)}\n`
    )
  }

  const full = [
    "# OpenConvoy",
    `> ${summary}`,
    [
      `This file is every page of the OpenConvoy documentation (${siteUrl}/docs) in one place, followed by the questions people most often ask.`,
      `A shorter index is at ${siteUrl}/llms.txt. The app's source is at https://github.com/gowth6m/openconvoy.`,
    ].join(" "),
    ...pages.map((page) =>
      // Demote each page one level, so the file has a single H1.
      pageMarkdown(page).replace(/^(#+) /gm, "#$1 ")
    ),
    "## Frequently asked questions",
    ...questions.map((item) => `### ${item.question}\n\n${item.answer}`),
  ].join("\n\n")

  await writeFile(path.join(publicDir, "llms-full.txt"), `${tidy(full)}\n`)

  console.log(
    `llms: wrote ${pages.length} docs pages as markdown, llms-full.txt (${questions.length} FAQ entries)`
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
