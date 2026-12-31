import { findDocsEntry } from "@/lib/docs"
import { faqs } from "@/lib/faq"
import { ogImage } from "@/lib/metadata"
import { site } from "@/lib/site"

/*
  Schema.org JSON-LD for search engines and AI crawlers. Google reads it for
  the site name and sitelinks, and an answer engine reads it as the plain facts
  behind the page. Every value comes from site.ts, docs.ts or faq.ts, so this
  file never holds a claim of its own.

  The ids tie the graph together: every page points at the same organisation,
  website and app instead of describing them again.
*/

const abs = (path: string) => new URL(path, site.url).toString()

const ids = {
  organization: abs("/#organization"),
  website: abs("/#website"),
  app: abs("/#app"),
  author: abs("/#author"),
}

/** On every page, from the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.organization,
        name: site.name,
        url: abs("/"),
        logo: {
          "@type": "ImageObject",
          url: abs("/brand/app-icon.png"),
          width: 1024,
          height: 1024,
        },
        sameAs: [site.repo],
        founder: { "@id": ids.author },
      },
      {
        "@type": "Person",
        "@id": ids.author,
        name: site.author,
        url: site.authorUrl,
        sameAs: [`https://github.com/${site.owner}`],
      },
      {
        // name + alternateName is what Google shows as the site name above a
        // result; it only reads it from the home page, but it costs nothing
        // to say the same everywhere.
        "@type": "WebSite",
        "@id": ids.website,
        name: site.name,
        alternateName: ["Open Convoy", site.formerName],
        url: abs("/"),
        description: site.summary,
        inLanguage: "en",
        publisher: { "@id": ids.organization },
      },
    ],
  }
}

/** The home page: the app itself, and the questions the page answers. */
export function homeGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": ids.app,
        name: site.name,
        alternateName: site.formerName,
        description: site.description,
        url: abs("/"),
        image: abs(ogImage.url),
        screenshot: [
          abs("/shots/oc-queue-dark.png"),
          abs("/shots/oc-thread-dark.png"),
          abs("/shots/oc-project-dark.png"),
        ],
        applicationCategory: "DeveloperApplication",
        applicationSubCategory: "AI coding agent workspace",
        operatingSystem: "macOS 14 or later",
        processorRequirements: "Apple Silicon or Intel (universal binary)",
        downloadUrl: abs(site.download),
        installUrl: abs("/docs/install"),
        releaseNotes: site.changelog,
        softwareHelp: { "@type": "WebPage", url: abs(site.docs) },
        license: site.licence,
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: [
          "A coordinator chat that starts a thread for each piece of work",
          "Each thread runs on its own model: Claude, GPT, Gemini, Grok, OpenRouter or a local model",
          "Runs Claude Code, Codex, Antigravity and Grok Build with your own subscription",
          "API keys for Anthropic, OpenAI, Google, xAI and OpenRouter, or a local server such as Ollama or LM Studio",
          "Every thread works in its own git worktree on its own branch",
          "Checklists, decision cards and an Overview of what needs you",
          "Project instructions and memory shared by every model",
          "Native Swift and SwiftUI, signed and notarised by Apple, updates itself",
        ],
        author: { "@id": ids.author },
        publisher: { "@id": ids.organization },
        mainEntityOfPage: { "@id": ids.website },
      },
      {
        "@type": "FAQPage",
        "@id": abs("/#faq"),
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  }
}

/** A docs page: the article, and where it sits under the home page. */
export function docsGraph(href: string) {
  const entry = findDocsEntry(href)
  const url = abs(href)
  const crumbs = [
    { name: site.name, url: abs("/") },
    { name: "Docs", url: abs("/docs") },
    ...(href === "/docs" ? [] : [{ name: entry.title, url }]),
  ]

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `${url}#article`,
        headline:
          href === "/docs"
            ? `${site.name} documentation`
            : `${entry.title} · ${site.name} docs`,
        description: entry.description,
        abstract: entry.lede,
        url,
        inLanguage: "en",
        image: abs(ogImage.url),
        about: { "@id": ids.app },
        isPartOf: { "@id": ids.website },
        author: { "@id": ids.author },
        publisher: { "@id": ids.organization },
        // The same text without the page around it, for anything that reads.
        encoding: {
          "@type": "MediaObject",
          contentUrl: abs(`${href}.md`),
          encodingFormat: "text/markdown",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    ],
  }
}
