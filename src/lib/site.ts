export const site = {
  name: "Meshvy",
  tagline: "Connect your repos. Claude draws how your app works.",
  description:
    "A native macOS app that connects the repositories your app is built from and has Claude draw how it all fits together: the parts, the screens, the endpoints, the requests between repos, the outside services, and a health check — an interactive map you can ask questions of.",
  url: siteUrl(),
  author: "Gowtham Ravindrathas",
  authorUrl: "https://gowtham.io",
  platform: "macOS 14+",
  owner: "gowth6m",
  repoName: "meshvy",
  repo: "https://github.com/gowth6m/meshvy",
  releases: "https://github.com/gowth6m/meshvy/releases",
  // The docs are a section of this site; the changelog is still the
  // repository's own, because a second place to write it is a second place to
  // forget. readme is for the few links that genuinely mean "the source".
  docs: "/docs",
  readme: "https://github.com/gowth6m/meshvy#readme",
  changelog: "https://github.com/gowth6m/meshvy/blob/main/CHANGELOG.md",
  licence: "https://github.com/gowth6m/meshvy/blob/main/LICENSE",
  claudeCode: "https://claude.com/claude-code",
  // The map engine Meshvy bundles, MIT. Credited wherever the map is.
  floorplan: "https://github.com/gowth6m/floorplan",
  /**
   * Resolves to the newest .dmg on GitHub at request time, so the button never
   * points at a version that has been superseded. See app/download/route.ts.
   */
  download: "/download",
  // The repository is public, so this needs no gh CLI and no sign-in.
  install:
    "curl -fsSL https://raw.githubusercontent.com/gowth6m/meshvy/main/Scripts/install.sh | bash",
} as const

// Canonical links, the sitemap and share cards build on this. Vercel fills in
// the production domain; set NEXT_PUBLIC_SITE_URL anywhere else.
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
  return "http://localhost:3000"
}
