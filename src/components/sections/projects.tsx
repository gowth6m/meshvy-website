import { ArrowUpIcon, PlusIcon } from "lucide-react"

import LabIcon, { type LabName } from "@/components/brand/lab-icon"
import Reveal from "@/components/elements/reveal"
import ThemedShot from "@/components/elements/themed-shot"

const parts = [
  {
    name: "The coordinator",
    detail:
      "The project chat. You ask; it answers quick questions itself and starts a thread for anything that changes files or takes more than a few steps.",
  },
  {
    name: "Threads",
    detail:
      "One piece of work each, in its own git worktree, with a checklist you can watch. A thread asks you on a decision card, with the option it recommends.",
  },
  {
    name: "The Overview",
    detail:
      "Every thread, grouped by what it needs from you. ⌥⌘N takes you to the next one waiting.",
  },
  {
    name: "Instructions and memory",
    detail:
      "A goal, standing instructions and a memory belong to the project. Every turn starts from them, whichever model runs it.",
  },
]

// The Overview, as rows: what the request above turned into a minute later.
const rows: {
  state: string
  dot: string
  threads: { lab: LabName; title: string; note: string }[]
}[] = [
  {
    state: "Waiting on you",
    dot: "bg-rose",
    threads: [
      {
        lab: "gemini",
        title: "Audit checkout accessibility",
        note: "Two fixes need a design call",
      },
    ],
  },
  {
    state: "Ready for review",
    dot: "bg-sage",
    threads: [
      {
        lab: "claude",
        title: "Add Apple Pay to checkout",
        note: "Pull request opened, checks green",
      },
    ],
  },
  {
    state: "Working",
    dot: "bg-amber",
    threads: [
      {
        lab: "openai",
        title: "Speed up the cart API",
        note: "3 of 5 on its checklist",
      },
      {
        lab: "grok",
        title: "Look up Apple Pay fees",
        note: "Reading the docs",
      },
    ],
  },
]

function Chip({ lab, children }: { lab: LabName; children: React.ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex translate-y-[-0.06em] items-center gap-[0.3em] rounded-[0.35em] border border-hair bg-raised px-[0.3em] py-[0.02em] align-middle text-ink">
      <LabIcon name={lab} className="size-[0.8em]" />
      {children}
    </span>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <Reveal>
          <h2 className="max-w-[11em]">
            One chat to ask in. A thread for every piece of work.
          </h2>
        </Reveal>

        {/* The composer, as the app draws it: what you would type. */}
        <Reveal delay={0.04} className="heading-gap">
          <div className="node mx-auto max-w-3xl p-5 md:p-7">
            <p className="font-display text-2xl leading-[1.35] font-medium tracking-[-0.03em] text-ink md:text-[2.125rem]">
              Add Apple Pay to checkout, and have{" "}
              <Chip lab="gemini">Gemini</Chip> audit the flow for
              accessibility while <Chip lab="openai">GPT</Chip> speeds up the
              cart.
            </p>
            <div className="mt-8 flex items-center gap-3 text-dim">
              <PlusIcon className="size-5" />
              <span className="ms-auto inline-flex items-center gap-2 text-sm">
                <LabIcon name="claude" className="size-4" />
                Claude Sonnet 5.5
              </span>
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-cobalt text-on-cobalt">
                <ArrowUpIcon className="size-5" />
              </span>
            </div>
          </div>
        </Reveal>

        {/* What it became: the Overview's groups as ruled rows. */}
        <div className="mx-auto mt-12 max-w-5xl">
          {rows.map((row, index) => (
            <Reveal key={row.state} delay={0.06 + index * 0.05}>
              <div className="grid gap-4 border-t border-hair py-6 md:grid-cols-[12rem_1fr] md:items-center">
                <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                  <span className={`size-2 rounded-full ${row.dot}`} />
                  {row.state}
                </p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {row.threads.map((thread) => (
                    <li
                      key={thread.title}
                      className="flex items-center gap-3.5 rounded-xl border border-hair bg-panel p-3.5"
                    >
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[28%] border border-hair bg-raised text-ink">
                        <LabIcon name={thread.lab} className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
                          {thread.title}
                        </span>
                        <span className="block truncate text-sm text-dim">
                          {thread.note}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <div className="border-t border-hair" />
        </div>

        <div className="heading-gap grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((part, index) => (
            <Reveal key={part.name} delay={index * 0.05}>
              <p className="font-display text-base font-semibold tracking-[-0.015em] text-ink">
                {part.name}
              </p>
              <p className="mt-2 text-[0.9375rem] text-dim">{part.detail}</p>
            </Reveal>
          ))}
        </div>

        {/* The same project in the app. */}
        <Reveal className="heading-gap">
          <figure className="node overflow-hidden p-1.5 md:p-2">
            <ThemedShot
              name="oc-project"
              alt="The Checkout revamp project in OpenConvoy: the coordinator has started three threads, and the Overview on the right sorts them into waiting on you, ready for review and working."
              width={2880}
              height={1354}
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="rounded-md md:rounded-sm"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
