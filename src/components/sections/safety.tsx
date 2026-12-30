import { CheckIcon } from "lucide-react"

import Reveal from "@/components/elements/reveal"
import SectionHeading from "@/components/elements/section-heading"

// What a thread may do in git, when you or the project's instructions ask.
const cans = ["commit", "push its branch", "open a pull request"]

const guarantees = [
  {
    title: "Every thread gets its own worktree",
    detail:
      "A thread works in a git worktree of the project's folders on its own openconvoy/… branch. Two threads never share a checkout, and neither touches yours.",
  },
  {
    title: "The coordinator does not change files",
    detail:
      "It can look, to answer a question, but anything that edits goes to a thread, where you can see it, stop it, and review it.",
  },
  {
    title: "Your keys stay in your keychain",
    detail:
      "API keys are saved in the macOS login keychain and sent only to the provider they belong to. Signed-in CLIs keep their own credentials.",
  },
  {
    title: "The uninstaller refuses to lose work",
    detail:
      "It hands each worktree back with git worktree remove and prunes the origin, but leaves alone any checkout holding uncommitted or unpushed work, and tells you which and why.",
  },
]

export default function Safety() {
  return (
    <section id="safety" className="section-padding">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="your repositories"
              title="Threads ship real work. Nothing lands behind your back."
              lede="A thread can commit, push its branch and open a pull request, using your own git and GitHub sign-in, when you or the project's instructions ask it to. OpenConvoy itself only cuts a worktree for each thread: every push happens in a thread you can watch, stop and review."
            />

            <ul className="mt-9 flex flex-wrap gap-2">
              {cans.map((can) => (
                <li key={can} className="chip gap-1.5 text-ink">
                  <CheckIcon className="size-3 text-cobalt" />
                  {can}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="divide-y divide-hair overflow-hidden rounded-xl border border-hair">
              {guarantees.map((guarantee) => (
                <li key={guarantee.title} className="flex gap-4 bg-panel p-6">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-cobalt" />
                  <div>
                    <p className="font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink">
                      {guarantee.title}
                    </p>
                    <p className="mt-1.5 text-sm text-dim">
                      {guarantee.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
