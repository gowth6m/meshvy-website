import type { Metadata } from "next"

import DocPage from "@/components/docs/doc-page"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { docsMetadata } from "@/lib/docs"

const HREF = "/docs/projects"

const settings = [
  {
    name: "Name and goal",
    detail: "The goal is one line the coordinator works toward.",
  },
  {
    name: "Folders",
    detail:
      "Usually repository checkouts. Each thread gets its own worktree of them.",
  },
  {
    name: "Coordinator model",
    detail: "Talks to you, plans, and starts threads.",
  },
  {
    name: "Thread model",
    detail: "What a new thread runs on unless you or the task ask for another.",
  },
  {
    name: "Other models threads may use",
    detail: "The coordinator may pick one of these for a thread by itself.",
  },
  {
    name: "Instructions",
    detail: "Standing rules every coordinator and thread turn is given.",
  },
  {
    name: "Threads at once",
    detail:
      "How many threads may run a turn at the same time. Four by default.",
  },
  {
    name: "Commands",
    detail:
      "Whether agents may run commands without asking. On by default; see Safety.",
  },
]

const groups = [
  {
    name: "Waiting on you",
    detail: "It asked a question, said it needs you, or failed.",
  },
  {
    name: "Ready for review",
    detail: "It finished and waits for your go-ahead.",
  },
  { name: "Working", detail: "A turn is running or queued." },
  { name: "Idle", detail: "Nothing running, nothing asked." },
  { name: "Resolved", detail: "Put away. Hidden until you ask to see it." },
]

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        A project is where you work on one goal. It has a{" "}
        <strong>coordinator</strong>, the chat you talk to, and the{" "}
        <strong>threads</strong> it starts for each piece of work. It works the
        way a project does in Claude Code, and the coordinator and each thread
        can run on a different model.
      </p>

      <h2 id="new">Making one</h2>
      <p>
        <strong>File → New Project…</strong> (⇧⌘N). Everything but the name can
        be changed later in <strong>Project Settings</strong> (⇧⌘,).
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-hair bg-panel">
        <Table>
          <TableBody>
            {settings.map((setting) => (
              <TableRow key={setting.name}>
                <TableCell className="align-top text-paper">
                  {setting.name}
                </TableCell>
                <TableCell className="whitespace-normal text-slate">
                  {setting.detail}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <h2 id="coordinator">The coordinator</h2>
      <p>
        Ask it anything in the project chat. It answers quick questions itself
        and starts a thread for anything that changes files or takes more than a
        few steps, giving the thread a brief and, if the task suits another
        model, a different model. When a thread finishes, asks a question or
        fails, the coordinator hears about it and tells you briefly.
      </p>
      <p>
        It does not change files itself. With an API model it has no tools that
        write; with a CLI it is told to leave changes to threads.
      </p>

      <h2 id="overview">The Overview</h2>
      <p>
        Beside the chat, every thread is grouped by what it needs from you. The
        sidebar shows how many are waiting on you in each project, and{" "}
        <strong>⌥⌘N</strong> opens the next one.
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-hair bg-panel">
        <Table>
          <TableBody>
            {groups.map((group) => (
              <TableRow key={group.name}>
                <TableCell className="text-paper">{group.name}</TableCell>
                <TableCell className="whitespace-normal text-slate">
                  {group.detail}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <h2 id="memory">Instructions and memory</h2>
      <p>
        Instructions are your standing rules. Memory is the agents&rsquo; own: a
        folder of short notes with a <code>MEMORY.md</code> index, which any
        turn can read and write, so a new thread does not have to ask you
        something an earlier one already learned.
      </p>

      <h2 id="from-013">Coming from 0.13</h2>
      <p>
        The first time 1.0 starts, each workspace becomes a project, with its
        repositories as folders and its notes as instructions. Its old worktrees
        are left where they are.
      </p>

      <h2 id="on-disk">Where it lives</h2>
      <p>
        Projects, their chats and memory are in{" "}
        <code>~/Library/Application Support/Meshvy/Projects</code>. Thread
        worktrees are under <code>~/.meshvy/projects</code>.
      </p>
    </DocPage>
  )
}
