import { docsNav } from "@/lib/docs"
import { faqs } from "@/lib/faq"
import { site } from "@/lib/site"

// Built once at deploy time, like the sitemap.
export const dynamic = "force-static"

/*
  /llms.txt, in the format of llmstxt.org: an H1, a one-line summary, the facts
  an assistant needs to describe the app correctly, then links to everything
  worth reading. Each docs link goes to the page's markdown copy, which
  tools/llms/build.mjs writes after the build; /llms-full.txt is all of them
  in one file.
*/
export function GET() {
  const url = (path: string) => `${site.url}${path}`

  const docs = docsNav
    .map(
      (group) =>
        `## ${group.title}\n\n` +
        group.entries
          .map(
            (entry) =>
              `- [${entry.title}](${url(`${entry.href}.md`)}): ${entry.description}`
          )
          .join("\n")
    )
    .join("\n\n")

  const body = `# ${site.name}

> ${site.summary}

${site.description}

Key facts:

- Platform: native macOS app (Swift and SwiftUI, no Electron), macOS 14 or later, universal binary for Apple Silicon and Intel. Signed with a Developer ID and notarised by Apple. Not available for Windows or Linux.
- Price: free to download and use. You pay only the model providers you choose, through your own subscriptions or API usage.
- Licence: source-available, not open source. Run, fork and modify it for your own use, including at work; no redistribution or offering it as a service. Source: ${site.repo}
- How it works: you talk to a coordinator in a project chat. It answers quick questions itself and starts a thread for each piece of work. Each thread runs on its own model, in its own git worktree on an \`openconvoy/…\` branch, keeps a checklist, asks you on decision cards, and reports back. The Overview groups threads by what they need from you.
- Models, through your subscription: Claude Code (\`claude\`), Codex (\`codex\`), Antigravity (\`agy\`) and Grok Build (\`grok\`), each run headless with your own sign-in. OpenConvoy never handles a lab sign-in itself.
- Models, through an API key: Anthropic, OpenAI, Google Gemini, xAI and OpenRouter, or a local OpenAI-compatible server such as Ollama or LM Studio. OpenConvoy runs its own agent loop for these. Keys are stored in the macOS login keychain and sent only to their own provider.
- Mixing models: the coordinator and every thread can each use a different model. A Claude coordinator can start a Gemini or GPT thread. Project tools reach CLIs through \`OpenConvoy mcp\`, an MCP server built into the app.
- Safety: OpenConvoy itself only runs \`git worktree add\` once per thread and never switches or changes your checkout. Threads commit, push their branch or open a pull request only when you or the project's instructions ask, and you can watch, stop and review every one.
- Install: \`${site.install}\`, or download the DMG from ${url(site.download)}. Run the script again to update; the app also updates itself from GitHub Releases.
- Formerly called ${site.formerName} (up to version 1.7).
- Made by ${site.author} (${site.authorUrl}).

${docs}

## Frequently asked questions

${faqs.map((faq) => `### ${faq.question}\n\n${faq.answer}`).join("\n\n")}

## Optional

- [Full documentation in one file](${url("/llms-full.txt")}): every docs page and the FAQ as one markdown file.
- [Changelog](${site.changelog}): what changed in each release.
- [Releases](${site.releases}): signed DMGs and update zips with SHA-256 checksums.
- [Source code](${site.repo}): the app's repository on GitHub.
- [Licence](${site.licence}): the full terms.
`

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
