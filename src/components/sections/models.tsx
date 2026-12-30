import LabIcon, { type LabName } from "@/components/brand/lab-icon"
import CodeNode from "@/components/elements/code-node"
import ModelRouting from "@/components/elements/model-routing"
import Reveal from "@/components/elements/reveal"

const runtimes: { lab: LabName; name: string; how: string; needs: string }[] = [
  {
    lab: "claude",
    name: "Claude Code",
    how: "claude -p --output-format stream-json",
    needs: "the claude CLI, signed in",
  },
  {
    lab: "codex",
    name: "Codex",
    how: "codex exec --json",
    needs: "the codex CLI, signed in",
  },
  {
    lab: "antigravity",
    name: "Antigravity",
    how: "agy -p --output-format stream-json",
    needs: "the agy CLI, signed in",
  },
  {
    lab: "grok",
    name: "Grok Build",
    how: "grok -p --output-format streaming-json",
    needs: "the grok CLI, signed in",
  },
  {
    lab: "openrouter",
    name: "API",
    how: "OpenConvoy's own agent loop",
    needs:
      "a key for Anthropic, OpenAI, Google, xAI or OpenRouter, or a local server",
  },
]

const tools = [
  ["post_message", "the only way to reach you"],
  ["request_decision", "a question with a recommended option"],
  ["start_thread", "a new thread, on a model of its choosing"],
  ["message_thread", "a follow-up to a running thread"],
  ["update_checklist", "the ✓ ✱ ○ list you watch"],
  ["memory_write", "something the next turn should know"],
] as const

const PAD = Math.max(...tools.map(([name]) => name.length)) + 3

export default function Models() {
  return (
    <section id="models" className="section-padding">
      <div className="container">
        <Reveal>
          <h2 className="max-w-[10em]">
            Each thread on the model that suits it.
          </h2>
          <p className="lede mt-8 max-w-2xl">
            Pick the coordinator&rsquo;s model and the default for threads.{" "}
            <strong>Name another in a message</strong> (&ldquo;use GPT for
            this&rdquo;), or list the models the coordinator may choose for a
            thread by itself, such as a cheap one for a quick lookup.
          </p>
        </Reveal>

        {/* A coordinator handing threads to different models. */}
        <Reveal delay={0.04} className="heading-gap">
          <ModelRouting />
        </Reveal>

        <Reveal delay={0.06} className="mt-12">
          <ul className="divide-y divide-hair border-y border-hair">
            {runtimes.map((runtime) => (
              <li
                key={runtime.name}
                className="grid gap-2 py-5 sm:grid-cols-[13rem_1fr_1fr] sm:items-center sm:gap-6"
              >
                <span className="flex items-center gap-3 font-display text-base font-semibold tracking-[-0.015em] text-ink">
                  <span className="inline-flex size-9 items-center justify-center rounded-[28%] border border-hair bg-panel text-ink">
                    <LabIcon name={runtime.lab} className="size-4.5" />
                  </span>
                  {runtime.name}
                </span>
                <code className="font-mono text-xs text-cobalt">
                  {runtime.how}
                </code>
                <span className="text-sm text-dim">{runtime.needs}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="heading-gap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.04em] text-ink md:text-[2.75rem]">
              Every model you can reach, in one searchable list.
            </p>
            <p className="mt-6 text-[0.9375rem] text-dim">
              The picker merges each provider&rsquo;s own model list: OpenRouter
              alone offers several hundred that can use tools, and it needs no
              key to look. Models that cannot call tools are left out, because
              they could neither start a thread nor edit a file.
            </p>

            <div className="mt-10 border-t border-hair pt-8">
              <h3>One set of project tools, whatever runs the turn</h3>
              <p className="mt-3 text-[0.9375rem] text-dim">
                API models get the tools directly. A CLI gets them through{" "}
                <span className="font-mono text-cobalt">OpenConvoy mcp</span>, a
                small MCP server inside the app binary that forwards each call
                to the app over a Unix socket. A Claude coordinator can start a
                Gemini thread, and the Gemini thread reports back the same way.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <CodeNode title="project tools">
              {tools.map(([name, note]) => (
                <span key={name}>
                  <span className="text-ink">{name}</span>
                  <span className="text-dim">
                    {" ".repeat(PAD - name.length)}# {note}
                  </span>
                  {"\n"}
                </span>
              ))}
            </CodeNode>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
