export const site = {
  name: "Meshvy",
  tagline: "Claude-style projects, on any model",
  description:
    "A native macOS app for Claude-style projects: you talk to a coordinator, it starts a thread for each piece of work, and the coordinator and every thread can run on a different model. Claude Code, Codex and Antigravity through their own CLIs, or Anthropic, OpenAI, Gemini, OpenRouter and local models through an API key.",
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
  openRouter: "https://openrouter.ai/models",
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
