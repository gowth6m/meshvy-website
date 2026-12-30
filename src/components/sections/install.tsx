import { ArrowDownIcon, ArrowUpRightIcon } from "lucide-react"

import InstallCommand from "@/components/elements/install-command"
import Reveal from "@/components/elements/reveal"
import ThemedShot from "@/components/elements/themed-shot"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"
import { externalLink } from "@/lib/utils"

const needs = [
  {
    term: "macOS 14 or later",
    detail: "Universal — one build for Apple Silicon and Intel.",
  },
  {
    term: "One way to run a model",
    detail:
      "A Claude, ChatGPT, Google or Grok subscription signed in through the lab's own CLI, or an API key for Anthropic, OpenAI, Google, xAI, OpenRouter, or a local server.",
    link: { label: "Get Claude Code", href: site.claudeCode },
  },
  {
    term: "Nothing else",
    detail:
      "Releases are signed with a Developer ID and notarised by Apple, so the download opens without a warning.",
  },
]

export default function Install() {
  return (
    <section id="install" className="section-padding overflow-x-clip">
      <div className="container">
        <Reveal>
          <h2 className="max-w-[9em]">
            Make a project.{" "}
            <span className="text-dim/55">Ask for something.</span>
          </h2>
          <p className="lede mt-8 max-w-xl">
            One command downloads the latest release, checks it against the
            published SHA-256 and installs it to{" "}
            <span className="font-mono text-base text-amber">
              /Applications
            </span>
            . <strong>Run it again to update.</strong>
          </p>

          <div className="mt-10 grid max-w-3xl gap-3">
            <InstallCommand />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-xl px-6 text-base"
              >
                <a href={site.download}>
                  Download the DMG
                  <ArrowDownIcon data-icon="inline-end" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-xl px-6"
              >
                <a href={site.repo} {...externalLink("Read the source")}>
                  Read the source
                  <ArrowUpRightIcon data-icon="inline-end" />
                </a>
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06} className="heading-gap">
          <figure className="node overflow-hidden p-1.5 md:p-2">
            <ThemedShot
              name="oc-thread"
              alt="An OpenConvoy thread running on Gemini asks whether to fix nine contrast issues or file them, with its checklist above the question and the coordinator's chat beside it."
              width={2880}
              height={1354}
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="rounded-md md:rounded-sm"
            />
          </figure>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="mt-14 grid gap-8 sm:grid-cols-3">
            {needs.map((need) => (
              <div key={need.term} className="border-t border-hair pt-4">
                <dt className="font-mono text-xs text-ink">{need.term}</dt>
                <dd className="mt-2 text-sm text-dim">
                  {need.detail}
                  {need.link && (
                    <>
                      {" "}
                      <a
                        href={need.link.href}
                        {...externalLink(need.link.label)}
                        className="rounded-sm text-cobalt underline decoration-cobalt/40 underline-offset-4 transition-colors hover:decoration-cobalt focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:outline-none"
                      >
                        {need.link.label}
                      </a>
                      .
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
