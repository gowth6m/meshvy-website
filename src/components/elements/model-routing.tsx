"use client"

import { motion, useReducedMotion } from "motion/react"

import Mark from "@/components/brand/mark"
import { cn, EASE_SOFT } from "@/lib/utils"

// The models section's picture: one coordinator handing work to threads that
// each run on a different lab's model. Drawn in the page's own node chrome, in
// the colours the app gives each lab's model badge (Theme.lab*), so it reads
// as the app rather than as artwork.

type Thread = {
  title: string
  model: string
  runtime: string
  /** Tailwind colour name of the lab's badge. */
  lab: "clay" | "sage" | "sky" | "lilac" | "stone"
  state: "working" | "review" | "waiting" | "done"
}

const threads: Thread[] = [
  {
    title: "Add Apple Pay to checkout",
    model: "claude-sonnet-5-5",
    runtime: "Claude Code",
    lab: "clay",
    state: "review",
  },
  {
    title: "Speed up the cart API",
    model: "gpt-6.3-astra",
    runtime: "Codex",
    lab: "sage",
    state: "working",
  },
  {
    title: "Audit checkout accessibility",
    model: "gemini-3.1-pro",
    runtime: "Antigravity",
    lab: "sky",
    state: "waiting",
  },
  {
    title: "Look up Stripe's webhook retries",
    model: "grok-code-fast-1",
    runtime: "xAI API",
    lab: "lilac",
    state: "done",
  },
  {
    title: "Rename the env vars in docs",
    model: "qwen3-coder",
    runtime: "local",
    lab: "stone",
    state: "done",
  },
]

// Literal class names, so Tailwind sees every one of them.
const dot: Record<Thread["lab"], string> = {
  clay: "bg-clay",
  sage: "bg-sage",
  sky: "bg-sky",
  lilac: "bg-lilac",
  stone: "bg-stone",
}
const stroke: Record<Thread["lab"], string> = {
  clay: "stroke-clay",
  sage: "stroke-sage",
  sky: "stroke-sky",
  lilac: "stroke-lilac",
  stone: "stroke-stone",
}

const states: Record<
  Thread["state"],
  { glyph: string; label: string; tone: string }
> = {
  working: { glyph: "✱", label: "working", tone: "text-amber" },
  review: { glyph: "✓", label: "ready for review", tone: "text-sage" },
  waiting: { glyph: "?", label: "waiting on you", tone: "text-rose" },
  done: { glyph: "✓", label: "done", tone: "text-dim" },
}

function LabChip({ lab, model }: { lab: Thread["lab"]; model: string }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5">
      <span className={cn("size-1.5 shrink-0 rounded-full", dot[lab])} />
      <span className="truncate font-mono text-[0.6875rem] text-amber">
        {model}
      </span>
    </span>
  )
}

export default function ModelRouting() {
  const reduceMotion = useReducedMotion()
  const n = threads.length

  return (
    // One trigger for the whole picture: the children play off its variants,
    // so a row near the bottom edge never waits on its own visibility.
    <motion.div
      className="node canvas relative overflow-hidden p-4 sm:p-6 md:p-8"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,0.95fr)_4.5rem_minmax(0,1fr)] md:gap-0 lg:grid-cols-[minmax(0,0.9fr)_7rem_minmax(0,1fr)]">
        {/* The coordinator: the project chat, where you ask. */}
        <div className="flex items-center">
          <div className="w-full overflow-hidden rounded-xl border border-hair bg-ground shadow-[0_18px_40px_-24px_var(--shadow-color)]">
            <div className="node-bar">
              <Mark className="h-4 w-6" />
              <span className="font-display text-sm font-semibold tracking-[-0.015em] text-ink">
                Coordinator
              </span>
              <span className="ms-auto">
                <LabChip lab="clay" model="claude-opus-5-5" />
              </span>
            </div>
            <div className="space-y-3.5 p-4 text-[0.8125rem] leading-[1.55]">
              <p className="ms-8 rounded-lg rounded-br-sm bg-raised px-3 py-2 text-ink">
                Ship Apple Pay this week. Use GPT for the cart API.
              </p>
              <p className="text-dim">
                <span className="text-ink">Started five threads.</span> GPT has
                the cart API, as you asked. A cheap, fast model checks
                Stripe&rsquo;s docs, and a local one does the renames.
              </p>
              <p className="font-mono text-[0.6875rem] leading-[1.7] text-dim">
                <span className="text-ink">start_thread</span> model:{" "}
                <span className="text-amber">gpt-6.3-astra</span>
                <br />
                <span className="text-ink">start_thread</span> model:{" "}
                <span className="text-amber">grok-code-fast-1</span>
              </p>
            </div>
          </div>
        </div>

        {/* The hand-offs. Rows are equal-height cells, so each thread's centre
            sits at (i + 0.5) / n of the column and the curves can be drawn in
            the column's own proportions. The strokes fade in rather than
            draw on: pathLength's dash maths ignores non-scaling-stroke, so a
            drawn line would stop short once the column is stretched. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="hidden h-full w-full overflow-visible md:block"
          fill="none"
        >
          {threads.map((thread, i) => {
            const y = ((i + 0.5) / n) * 100
            const d = `M-1 50 C 55 50, 45 ${y}, 103 ${y}`
            return (
              <g key={thread.title}>
                <path
                  d={d}
                  className="stroke-hair"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d={d}
                  className={stroke[thread.lab]}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  variants={{
                    hidden: { opacity: 0 },
                    shown: { opacity: 0.9 },
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.9,
                    ease: EASE_SOFT,
                    delay: reduceMotion ? 0 : 0.25 + i * 0.09,
                  }}
                />
              </g>
            )
          })}
        </svg>

        {/* The threads, each on its own lab's model. */}
        <ul className="grid grid-rows-5">
          {threads.map((thread, i) => {
            const state = states[thread.state]
            return (
              <motion.li
                key={thread.title}
                className="flex items-center py-1 md:py-1.5"
                variants={{
                  hidden: { opacity: 0, x: reduceMotion ? 0 : -10 },
                  shown: { opacity: 1, x: 0 },
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.6,
                  ease: EASE_SOFT,
                  delay: reduceMotion ? 0 : 0.55 + i * 0.09,
                }}
              >
                <div className="relative flex w-full items-center gap-3 overflow-hidden rounded-lg border border-hair bg-ground py-2.5 ps-4 pe-3 shadow-[0_12px_30px_-22px_var(--shadow-color)]">
                  <span
                    className={cn(
                      "absolute inset-y-0 start-0 w-[3px]",
                      dot[thread.lab]
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.8125rem] font-medium text-ink">
                      {thread.title}
                    </p>
                    <p className="mt-0.5 flex min-w-0 items-center gap-2">
                      <LabChip lab={thread.lab} model={thread.model} />
                      <span className="hidden shrink-0 text-[0.6875rem] text-dim sm:inline">
                        {thread.runtime}
                      </span>
                    </p>
                  </div>
                  <span
                    className={cn(
                      "flex shrink-0 items-center gap-1.5 text-[0.6875rem]",
                      state.tone
                    )}
                  >
                    <span className="font-mono">{state.glyph}</span>
                    <span className="hidden lg:inline">{state.label}</span>
                  </span>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </motion.div>
  )
}
