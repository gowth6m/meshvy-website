import type { MetadataRoute } from "next"

import { docsEntries } from "@/lib/docs"
import { site } from "@/lib/site"

// The build time stands in for "last changed": the site only changes when it
// is deployed, and a fresh date tells crawlers to come back for it.
const lastModified = new Date()

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    // The overview first, then the pages in the order the sidebar lists them.
    ...docsEntries.map((entry) => ({
      url: `${site.url}${entry.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: entry.href === "/docs" ? 0.8 : 0.6,
    })),
  ]
}
