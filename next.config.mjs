/** @type {import('next').NextConfig} */

// The markdown copies of the docs (tools/llms/build.mjs) are for AI assistants.
// Search engines should index the HTML page instead, so each copy says so and
// names that page as canonical.
// Google wants an absolute URL in a canonical Link header. Same order as
// siteUrl() in src/lib/site.ts.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

const markdownHeaders = (canonical) => [
  { key: "Content-Type", value: "text/markdown; charset=utf-8" },
  { key: "X-Robots-Tag", value: "noindex, follow" },
  ...(canonical
    ? [{ key: "Link", value: `<${siteUrl}${canonical}>; rel="canonical"` }]
    : []),
]

const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Dev only: skip the optimizer (and its .next/cache/images cache) so replacing
    // an image at the same path shows up on refresh — no need to wipe .next.
    unoptimized: process.env.NODE_ENV === "development",
  },
  async headers() {
    return [
      { source: "/docs.md", headers: markdownHeaders("/docs") },
      {
        source: "/docs/:page([a-z0-9-]+).md",
        headers: markdownHeaders("/docs/:page"),
      },
      {
        source: "/llms-full.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      },
    ]
  },
}

export default nextConfig
