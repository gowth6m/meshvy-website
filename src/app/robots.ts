import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

// AI search and answer engines, named so it is plain they are welcome: some
// hosts and CDNs block these by default, and a robots.txt that names them is
// the clearest sign a site wants to be cited.
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "cohere-ai",
  "CCBot",
]

export default function robots(): MetadataRoute.Robots {
  // /download is a redirect to a .dmg on GitHub: nothing to index, and every
  // crawl of it is a download counted against the release.
  const disallow = ["/download"]

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: aiCrawlers, allow: "/", disallow },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  }
}
