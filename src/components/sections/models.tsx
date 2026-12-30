import Image from "next/image"

import CodeNode from "@/components/elements/code-node"
import Reveal from "@/components/elements/reveal"
import SectionHeading from "@/components/elements/section-heading"
import ThemedShot from "@/components/elements/themed-shot"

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
    name: "Grok Build",
    how: "grok -p --output-format streaming-json",
    needs: "the grok CLI, signed in",
  },
  {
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
          <SectionHeading
            eyebrow="any model"
            title="Each thread on the model that suits it."
            lede="Pick the coordinator's model and the default for threads. Name another in a message (“use GPT for this”), or list the models the coordinator may choose for a thread by itself, such as a cheap one for a quick lookup."
          />
        </Reveal>

        {/* Artwork, not a capture: one stone per lab, in the colours the
            app gives each lab's model badges. */}
        <Reveal delay={0.04} className="heading-gap">
          <div className="node relative aspect-[4/3] overflow-hidden sm:aspect-[2/1]">
            <Image
              src="/art/models-dark.webp"
              alt=""
              fill
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="object-cover object-[50%_55%]"
            />
          </div>
        </Reveal>

        <Reveal delay={0.06} className="mt-6">
          <ul className="divide-y divide-hair overflow-hidden rounded-xl border border-hair">
            {runtimes.map((runtime) => (
              <li
                key={runtime.name}
                className="grid gap-1 bg-panel px-5 py-4 sm:grid-cols-[9rem_1fr_1fr] sm:items-baseline sm:gap-5"
              >
                <span className="font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink">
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
            <blockquote className="border-s-2 border-cobalt ps-6">
              <p className="font-display text-xl leading-[1.35] font-semibold tracking-[-0.025em] text-ink md:text-2xl">
                Every model you can reach, in one searchable list.
              </p>
              <p className="mt-4 text-[0.9375rem] text-dim">
                The picker merges each provider&rsquo;s own model list:
                OpenRouter alone offers several hundred that can use tools, and
                it needs no key to look. Models that cannot call tools are left
                out, because they could neither start a thread nor edit a file.
              </p>
            </blockquote>

            <div className="mt-8 border-t border-hair pt-8">
              <h3>One set of project tools, whatever runs the turn</h3>
              <p className="mt-3 text-[0.9375rem] text-dim">
                API models get the tools directly. A CLI gets them through{" "}
                <span className="font-mono text-cobalt">OpenConvoy mcp</span>, a small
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
        {/* Accounts: how a lab's models become available at all. */}
        <div className="heading-gap grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow">settings → accounts</p>
            <h3 className="mt-4 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.03em] md:text-[2rem]">
              Bring the subscriptions you already pay for.
            </h3>
            <p className="mt-5 text-[0.9375rem] text-dim">
              Claude, OpenAI, Gemini and Grok each get a card. Sign in with your
              plan through the lab&rsquo;s own CLI, or add an API key, and that
              lab&rsquo;s models show up in every picker. The card says whether
              you are signed in, and on which plan.
            </p>
            <p className="mt-4 text-[0.9375rem] text-dim">
              OpenConvoy never handles a sign-in itself. Anthropic, Google and xAI
              don&rsquo;t let other apps offer theirs, so the button opens the
              CLI&rsquo;s own sign-in, which finishes on the lab&rsquo;s page.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <figure className="node mx-auto max-w-md overflow-hidden p-1.5 md:p-2">
              <ThemedShot
                name="settings"
                alt="OpenConvoy's Settings: Appearance set to Dark, and Accounts cards for Claude and OpenAI signed in, Gemini offering Sign in with Google, and Grok offering to install Grok Build."
                width={1200}
                height={1496}
                sizes="(min-width: 1024px) 28rem, 100vw"
                className="rounded-md md:rounded-sm"
              />
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
