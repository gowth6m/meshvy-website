import { CheckIcon } from "lucide-react"

import Reveal from "@/components/elements/reveal"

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
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="max-w-[9em] text-[clamp(2.4rem,3.6vw+0.75rem,4.75rem)]">
              Threads ship real work. Nothing lands behind your back.
            </h2>
            <p className="lede mt-8 max-w-xl">
              A thread can{" "}
              <strong>commit, push its branch and open a pull request</strong>{" "}
              with your own git and GitHub sign-in, when you or the
              project&rsquo;s instructions ask. Every push happens in a thread
              you can watch, stop and review.
            </p>

            <ul className="mt-9 flex flex-wrap gap-2">
              {cans.map((can) => (
                <li key={can} className="chip gap-1.5 py-1 text-ink">
                  <CheckIcon className="size-3 text-cobalt" />
                  {can}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:pt-3">
            <ul className="divide-y divide-hair border-y border-hair">
              {guarantees.map((guarantee) => (
                <li key={guarantee.title} className="flex gap-4 py-6">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-cobalt" />
                  <div>
                    <p className="font-display text-base font-semibold tracking-[-0.015em] text-ink">
                      {guarantee.title}
                    </p>
                    <p className="mt-1.5 text-[0.9375rem] text-dim">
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
