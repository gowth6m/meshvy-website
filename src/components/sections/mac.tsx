import {
  CpuIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  TerminalIcon,
} from "lucide-react"

import LabIcon from "@/components/brand/lab-icon"
import Mark from "@/components/brand/mark"
import Reveal from "@/components/elements/reveal"
import { site } from "@/lib/site"

// Why it being a Mac app is a feature and not a limitation. Each of these is
// something a cross-platform shell could not do, or could not do this way.
const traits = [
  {
    icon: CpuIcon,
    title: "Swift and SwiftUI, no dependencies",
    detail:
      "No Electron, no bundled browser runtime, nothing to warm up. A universal binary for Apple Silicon and Intel on macOS 14 and later.",
  },
  {
    icon: TerminalIcon,
    title: "Your CLIs, your subscriptions",
    detail:
      "Claude Code, Codex, Antigravity and Grok Build run headless with your own sign-in. OpenConvoy hands them its project tools through an MCP server built into the app.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Signed, notarised, and checkable",
    detail:
      "Releases are signed with a Developer ID and notarised by Apple. The release workflow gates on proving it, and the script that proves it ships with the source.",
  },
  {
    icon: RefreshCwIcon,
    title: "It updates itself, and can fall back",
    detail:
      "A newer release shows up with its notes and one button. If the swap ever fails the old bundle goes back, so an update cannot leave you with nothing installed.",
  },
]

const shortcuts = [
  { keys: "⇧⌘N", label: "New project" },
  { keys: "⇧⌘,", label: "Project settings" },
  { keys: "⌘↩", label: "Send" },
  { keys: "⌥⌘N", label: "Next thread waiting on you" },
  { keys: "⌘,", label: "Settings: API keys and CLIs" },
]

// The page's one long statement, set at display size with the claims lifted
// to full ink and the rest of the sentence left dim around them.
function Statement() {
  const dim = "text-dim/55"
  return (
    <p className="font-display text-[clamp(1.9rem,4.4vw,4.25rem)] leading-[1.08] font-semibold tracking-[-0.045em] text-ink">
      <span className={dim}>OpenConvoy is </span>a native Mac app
      <span className={dim}> that lets you run </span>
      any model
      <span className="mx-[0.2em] inline-flex translate-y-[0.08em] align-baseline">
        {(["claude", "openai", "gemini", "grok", "ollama"] as const).map(
          (lab, index) => (
            <span
              key={lab}
              className="inline-flex size-[0.95em] items-center justify-center rounded-[28%] border border-hair bg-panel text-ink"
              style={{
                marginInlineStart: index ? "-0.2em" : 0,
                rotate: `${index % 2 ? 6 : -6}deg`,
              }}
            >
              <LabIcon name={lab} className="size-[0.5em]" />
            </span>
          )
        )}
      </span>
      <span className={dim}> on any piece of work, keeps </span>
      every thread in its own worktree
      <span className={dim}>, and never pushes anything </span>
      you can&rsquo;t watch, stop and review
      <span className={dim}>
        . Swift all the way down, signed, notarised, and{" "}
      </span>
      yours to read
      <Mark className="ms-[0.2em] inline-block h-[0.7em] w-[1.05em] align-baseline" />
    </p>
  )
}

export default function Mac() {
  return (
    <section id="mac" className="section-padding">
      <div className="container">
        <Reveal>
          <Statement />
        </Reveal>

        <div className="heading-gap grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {traits.map((trait, index) => (
            <Reveal key={trait.title} delay={index * 0.06}>
              <div className="border-t border-hair pt-5">
                <trait.icon className="size-4 text-cobalt" />
                <p className="mt-4 font-display text-base font-semibold tracking-[-0.015em] text-ink">
                  {trait.title}
                </p>
                <p className="mt-1.5 text-sm text-dim">{trait.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 md:mt-28">
          <div className="grid gap-10 rounded-3xl border border-hair bg-panel px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h3 className="font-display text-3xl leading-[1.05] font-semibold tracking-[-0.04em] md:text-5xl">
                Reachable without the trackpad.
              </h3>
              <p className="mt-6 text-sm text-dim">
                The rest is in{" "}
                <a
                  href={site.docs}
                  className="rounded-sm text-cobalt underline decoration-cobalt/40 underline-offset-4 transition-colors hover:decoration-cobalt focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:outline-none"
                >
                  the docs
                </a>
                .
              </p>
            </div>

            <ul className="grid gap-x-10 sm:grid-cols-2">
              {shortcuts.map((shortcut) => (
                <li
                  key={shortcut.keys}
                  className="flex items-center gap-4 border-b border-hair py-4"
                >
                  <kbd className="inline-flex min-w-14 justify-center rounded-lg border border-hair bg-raised px-2 py-1 font-mono text-[0.8125rem] text-ink">
                    {shortcut.keys}
                  </kbd>
                  <span className="text-sm text-dim">{shortcut.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
