import type { Metadata } from "next"
import { CheckIcon } from "lucide-react"

import DocPage from "@/components/docs/doc-page"
import { Badge } from "@/components/ui/badge"
import { docsMetadata } from "@/lib/docs"
import { site } from "@/lib/site"

const HREF = "/docs/safety"

const nevers = ["push", "merge", "rebase", "rewrite history"]

const guarantees = [
  {
    title: "One write command, for each thread",
    detail:
      "The only git OpenConvoy itself runs that writes is worktree add, once per thread, on a new openconvoy/… branch. Your own checkout is never switched or changed.",
  },
  {
    title: "Threads never share a checkout",
    detail:
      "Each one works in its own worktree, so two agents can't edit the same files under each other, or under you.",
  },
  {
    title: "Keys stay in your keychain",
    detail:
      "API keys are saved in the macOS login keychain and sent only to their own provider. Signed-in CLIs keep their own credentials.",
  },
  {
    title: "The uninstaller refuses to lose work",
    detail:
      "It hands each worktree back with git worktree remove, but leaves alone any checkout holding uncommitted or unpushed work, and tells you which and why.",
  },
]

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        Your repositories are the one thing here that is genuinely
        irreplaceable. OpenConvoy itself only ever adds a worktree for a thread.
        Threads do the rest: a thread can commit, push its branch and open a
        pull request through its own commands, with your git and GitHub sign-in,
        when you or the project&rsquo;s instructions ask it to.
      </p>

      <h2 id="never">What OpenConvoy never does on its own</h2>
      <p>
        None of these happen unless a thread you can see does them, in its own
        worktree and on its own branch:
      </p>
      <ul className="mt-6 flex list-none flex-wrap gap-2 ps-0">
        {nevers.map((never) => (
          <li key={never} className="mt-0">
            <Badge
              variant="secondary"
              // A hairline through the word: the action is cut, not absent.
              className="relative font-mono text-dim before:absolute before:inset-x-2 before:top-1/2 before:h-px before:bg-dim/60"
            >
              {never}
            </Badge>
          </li>
        ))}
      </ul>

      <h2 id="guarantees">The guarantees behind that</h2>
      <ul className="mt-6 flex list-none flex-col gap-4 ps-0">
        {guarantees.map((guarantee) => (
          <li
            key={guarantee.title}
            className="mt-0 flex gap-4 rounded-xl border border-hair bg-panel p-5"
          >
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-cobalt" />
            <div>
              <p className="mt-0 font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink">
                {guarantee.title}
              </p>
              <p className="mt-1.5 text-sm">{guarantee.detail}</p>
            </div>
          </li>
        ))}
      </ul>

      <h2 id="agents">What an agent can still do</h2>
      <p>
        The agents OpenConvoy runs edit files, run commands, and commit or push if
        their instructions or your message ask them to. Each project has one
        setting that governs how freely: <strong>allow commands</strong>, on by
        default.
      </p>
      <ul>
        <li>
          <strong>On:</strong> Claude Code runs with{" "}
          <code>--permission-mode bypassPermissions</code>, Codex in its{" "}
          <code>workspace-write</code> sandbox, Antigravity with{" "}
          <code>--dangerously-skip-permissions</code>, Grok Build with{" "}
          <code>--always-approve</code>, and API models may run shell commands
          in the thread&rsquo;s folder. Nothing stops to ask.
        </li>
        <li>
          <strong>Off:</strong> Claude Code and Antigravity may only edit files,
          Codex is read-only, and API models get no command tool.
        </li>
      </ul>
      <p>
        Put the rules you want kept, such as &ldquo;never push&rdquo;, in the
        project&rsquo;s instructions: every turn, on every model, starts from
        them.
      </p>

      <h2 id="licence">Licence</h2>
      <p>
        Source-available, not open source. You may run OpenConvoy and fork or modify
        it for your own use, including at work — you may not redistribute it or
        a derivative, or offer it to others as a service. The full terms are in
        the{" "}
        <a href={site.licence} target="_blank" rel="noreferrer">
          LICENSE
        </a>
        .
      </p>
    </DocPage>
  )
}
