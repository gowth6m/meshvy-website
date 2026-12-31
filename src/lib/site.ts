export const site = {
  name: "OpenConvoy",
  tagline: "One workspace for every AI model",
  /**
   * The short pitch: the home page's meta description and the line a search
   * result or an AI answer quotes. Kept under 160 characters so Google shows
   * it whole.
   */
  summary:
    "A free Mac app that runs Claude Code, Codex, Gemini, Grok and any model side by side: one coordinator, a thread for each task, each in its own git worktree.",
  description:
    "A multi-model workspace for your Mac: you talk to a coordinator, it starts a thread for each piece of work, and each one runs on the model that suits it. Claude Code, Codex, Antigravity and Grok Build through your own subscriptions, or Anthropic, OpenAI, Gemini, xAI, OpenRouter and local models through an API key.",
  url: siteUrl(),
  author: "Gowtham Ravindrathas",
  authorUrl: "https://gowtham.io",
  platform: "macOS 14+",
  /** What the app was called up to 1.7, so a search for the old name still finds it. */
  formerName: "Meshvy",
  owner: "gowth6m",
  repoName: "openconvoy",
  repo: "https://github.com/gowth6m/openconvoy",
  releases: "https://github.com/gowth6m/openconvoy/releases",
  // The docs are a section of this site; the changelog is still the
  // repository's own, because a second place to write it is a second place to
  // forget. readme is for the few links that genuinely mean "the source".
  docs: "/docs",
  readme: "https://github.com/gowth6m/openconvoy#readme",
  changelog: "https://github.com/gowth6m/openconvoy/blob/main/CHANGELOG.md",
  licence: "https://github.com/gowth6m/openconvoy/blob/main/LICENSE",
  claudeCode: "https://claude.com/claude-code",
  openRouter: "https://openrouter.ai/models",
  /**
   * Resolves to the newest .dmg on GitHub at request time, so the button never
   * points at a version that has been superseded. See app/download/route.ts.
   */
  download: "/download",
  // The repository is public, so this needs no gh CLI and no sign-in.
  install: "curl -fsSL https://openconvoy.com/install.sh | bash",
} as const

// Canonical links, the sitemap and share cards build on this. Vercel fills in
// the production domain; set NEXT_PUBLIC_SITE_URL anywhere else.
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL
  if (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
  return "http://localhost:3000"
}
