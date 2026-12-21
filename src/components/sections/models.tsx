import CodeNode from "@/components/elements/code-node"
import Reveal from "@/components/elements/reveal"
import SectionHeading from "@/components/elements/section-heading"

const runtimes = [
  {
    name: "Claude Code",
    how: "claude -p --output-format stream-json",
    needs: "the claude CLI, signed in",
  },
  {
    name: "Codex",
    how: "codex exec --json",
    needs: "the codex CLI, signed in",
  },
  {
    name: "Antigravity",
    how: "agy -p --output-format stream-json",
    needs: "the agy CLI, signed in",
  },
  {
    name: "API",
    how: "Meshvy's own agent loop",
    needs:
      "a key for Anthropic, OpenAI, Google or OpenRouter, or a local server",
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
          <SectionHeading
            eyebrow="any model"
            title="Each thread on the model that suits it."
            lede="Pick the coordinator's model and the default for threads. Name another in a message (“use GPT for this”), or list the models the coordinator may choose for a thread by itself, such as a cheap one for a quick lookup."
          />
        </Reveal>

        <Reveal delay={0.06} className="heading-gap">
          <ul className="divide-y divide-hair overflow-hidden rounded-xl border border-hair">
            {runtimes.map((runtime) => (
              <li
                key={runtime.name}
                className="grid gap-1 bg-panel px-5 py-4 sm:grid-cols-[9rem_1fr_1fr] sm:items-baseline sm:gap-5"
              >
                <span className="font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-paper">
                  {runtime.name}
                </span>
                <code className="font-mono text-xs text-mint">
                  {runtime.how}
                </code>
                <span className="text-sm text-slate">{runtime.needs}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="heading-gap grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <blockquote className="border-s-2 border-mint ps-6">
              <p className="font-display text-xl leading-[1.35] font-semibold tracking-[-0.025em] text-paper md:text-2xl">
                Every model you can reach, in one searchable list.
              </p>
              <p className="mt-4 text-[0.9375rem] text-slate">
                The picker merges each provider&rsquo;s own model list:
                OpenRouter alone offers several hundred that can use tools, and
                it needs no key to look. Models that cannot call tools are left
                out, because they could neither start a thread nor edit a file.
              </p>
            </blockquote>

            <div className="mt-8 border-t border-hair pt-8">
              <h3>One set of project tools, whatever runs the turn</h3>
              <p className="mt-3 text-[0.9375rem] text-slate">
                API models get the tools directly. A CLI gets them through{" "}
                <span className="font-mono text-mint">Meshvy mcp</span>, a small
                MCP server inside the app binary that forwards each call to the
                app over a Unix socket. A Claude coordinator can start a Gemini
                thread, and the Gemini thread reports back the same way.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <CodeNode title="project tools">
              {tools.map(([name, note]) => (
                <span key={name}>
                  <span className="text-paper">{name}</span>
                  <span className="text-slate">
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
