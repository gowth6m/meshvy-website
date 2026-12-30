import type { Metadata } from "next"

import DocPage from "@/components/docs/doc-page"
import CodeNode from "@/components/elements/code-node"
import { docsMetadata } from "@/lib/docs"

const HREF = "/docs/threads"

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        A thread is one piece of work. The coordinator starts it with a title, a
        brief and a model; from then on it runs on its own, in its own folder,
        and reports back.
      </p>

      <h2 id="worktree">Its own worktree</h2>
      <p>
        Each thread gets a git worktree of the project&rsquo;s folders on a new{" "}
        <code>openconvoy/…</code> branch, cut from what each repository has checked
        out. Two threads never share a checkout, and neither touches yours. The
        branch is named after the thread&rsquo;s title, so it reads well in a
        pull request.
      </p>
      <CodeNode title="on disk" className="mt-6">
        <span className="text-ink">~/.openconvoy/projects/p-4k2…/threads/</span>
        {"\n  "}
        <span className="text-cobalt">t-ab12x9q/</span>
        {"\n    "}
        <span className="text-cobalt">shop-web/</span>
        <span className="text-dim"> → on </span>
        <span className="text-amber">openconvoy/add-apple-pay-ab12</span>
        {"\n    "}
        <span className="text-cobalt">shop-api/</span>
        <span className="text-dim"> → on </span>
        <span className="text-amber">openconvoy/add-apple-pay-ab12</span>
      </CodeNode>
      <p>
        With one repository, the thread works straight in its worktree; with
        several, each gets a subfolder named after it. Git can&rsquo;t isolate a
        folder that is not a repository, so if a project has no repositories,
        threads work directly in its first folder.
      </p>

      <h2 id="reporting">How it reports</h2>
      <p>
        A thread keeps a checklist (✓ done, ✱ in progress, ○ not started) at the
        top of its view, and posts a message when it has a result, a blocker or
        a question. When it needs you to choose, it puts a decision card in
        front of you with the option it recommends. Results and questions go to
        the coordinator too, which is how the project chat stays current.
      </p>

      <h2 id="talking">Talking to it</h2>
      <p>
        Open a thread from the Overview or from its chip in the project chat and
        write to it directly. Stop stops the turn in flight. The menu beside its
        model changes the model for its next turn, and{" "}
        <strong>Resolve Thread</strong> puts it away; resolving keeps its
        worktree.
      </p>

      <h2 id="failure">When one fails</h2>
      <p>
        A turn that errors marks the thread as waiting on you, posts what went
        wrong, and tells the coordinator, which can start another thread or ask
        you what to do.
      </p>
    </DocPage>
  )
}
