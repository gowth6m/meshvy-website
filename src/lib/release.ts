import { site } from "@/lib/site"

const LATEST = `https://api.github.com/repos/${site.owner}/${site.repoName}/releases/latest`

export type Release = {
  /** "0.14.0", with the tag's leading v taken off. */
  version: string
  url: string
  publishedAt: string
  dmg?: string
}

// Asks GitHub which release is current, cached for an hour so a burst of
// visitors costs one API call rather than one each. The page and /download
// both read it, so the version the hero names is the one the button fetches.
// Returns null when GitHub is rate-limiting or unreachable: callers fall back
// to the releases page rather than guessing a version.
export async function latestRelease(): Promise<Release | null> {
  try {
    const response = await fetch(LATEST, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
      },
      next: { revalidate: 3600 },
    })
    if (!response.ok) return null

    const release = (await response.json()) as {
      tag_name?: string
      html_url?: string
      published_at?: string
      assets?: { name?: string; browser_download_url?: string }[]
    }
    if (!release.tag_name) return null

    return {
      version: release.tag_name.replace(/^v/, ""),
      url: release.html_url ?? site.releases,
      publishedAt: release.published_at ?? "",
      dmg: release.assets?.find((asset) => asset.name?.endsWith(".dmg"))
        ?.browser_download_url,
    }
  } catch {
    return null
  }
}
