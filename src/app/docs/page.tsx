import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon, InfoIcon } from "lucide-react"

import DocPage from "@/components/docs/doc-page"
import CodeNode from "@/components/elements/code-node"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { docsMetadata, docsNav } from "@/lib/docs"
import { site } from "@/lib/site"

const HREF = "/docs"

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        OpenConvoy is a multi-model workspace for your Mac. You talk to a
        coordinator; it starts a thread for each piece of work and tells you how
        each one went. The coordinator and every thread can run on a different
        model: Claude, GPT, Gemini, Grok, anything on OpenRouter, or a model on
        your own Mac.
      </p>

      <Alert className="mt-8">
        <InfoIcon />
        <AlertTitle>What you need</AlertTitle>
        <AlertDescription>
          macOS 14 or later, Apple Silicon or Intel, and one way to run a model:
          a signed-in{" "}
          <a href={site.claudeCode} target="_blank" rel="noreferrer">
            Claude Code
          </a>
          , Codex, Antigravity or Grok Build, or an API key for Anthropic,
          OpenAI, Google, xAI, OpenRouter or a local server.
        </AlertDescription>
      </Alert>

      <h2 id="three-ideas">Three ideas</h2>
      <p>
        Everything else in these pages is detail on one of these, and they are
        worth reading in this order.
      </p>
      <ol>
        <li>
          <strong>One chat, a thread for every piece of work.</strong> The
          coordinator takes your requests and starts a thread for each piece of
          work. Threads report back, ask you on decision cards, and keep a
          checklist you can watch.
        </li>
        <li>
          <strong>Any model, per conversation.</strong> Pick the
          coordinator&rsquo;s model and a default for threads; name another in a
          message, or let the coordinator choose from models you allow.
        </li>
        <li>
          <strong>Every thread has its own worktree.</strong> Threads work on
          their own <code>openconvoy/…</code> branch in a git worktree of the
          project&rsquo;s folders, so they never share a checkout.
        </li>
      </ol>

      <CodeNode title="a project" className="mt-8">
        <span className="text-ink">coordinator</span>
        <span className="text-dim">{"                  "}</span>
        <span className="text-amber">claude-code:claude-opus-5-5</span>
        {"\n  "}
        <span className="text-cobalt">Add Apple Pay to checkout</span>
        <span className="text-dim">{"   "}</span>
        <span className="text-amber">claude-code:claude-sonnet-5-5</span>
        {"\n  "}
        <span className="text-cobalt">Audit accessibility</span>
        <span className="text-dim">{"         "}</span>
        <span className="text-amber">google:gemini-3.1-pro</span>
        {"\n  "}
        <span className="text-cobalt">Speed up the cart API</span>
        <span className="text-dim">{"       "}</span>
        <span className="text-amber">codex:gpt-6.3-astra</span>
      </CodeNode>

      <h2 id="pages">Every page</h2>

      {docsNav.map((group) => (
        <section key={group.title} className="mt-8">
          <p className="eyebrow">{group.title}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {group.entries
              .filter((entry) => entry.href !== HREF)
              .map((entry) => (
                <Card
                  key={entry.href}
                  className="relative transition-colors hover:border-dim/50"
                >
                  <CardHeader>
                    <CardTitle>
                      {/* The whole card is the target: the link is stretched
                          over it rather than being a word inside it. */}
                      <Link
                        href={entry.href}
                        className="flex items-center gap-1.5 after:absolute after:inset-0 after:rounded-xl focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:outline-none"
                      >
                        {entry.title}
                        <ArrowRightIcon className="size-3.5 text-dim" />
                      </Link>
                    </CardTitle>
                    <CardDescription>{entry.lede}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
          </div>
        </section>
      ))}
    </DocPage>
  )
}
