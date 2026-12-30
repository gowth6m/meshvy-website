import CodeNode from "@/components/elements/code-node"
import Reveal from "@/components/elements/reveal"
import SectionHeading from "@/components/elements/section-heading"
import ThemedShot from "@/components/elements/themed-shot"

const parts = [
  {
    name: "The coordinator",
    detail:
      "The project chat. You ask; it answers quick questions itself and starts a thread for anything that changes files or takes more than a few steps. Then it tells you, briefly, how each one went.",
  },
  {
    name: "Threads",
    detail:
      "One piece of work each, in its own git worktree, with a checklist you can watch and a model picked for the task. A thread asks you on a decision card, with the option it recommends.",
  },
  {
    name: "The Overview",
    detail:
      "Every thread, grouped by what it needs from you: waiting on you, ready for review, working, idle, resolved. ⌥⌘N takes you to the next one waiting.",
  },
  {
    name: "Instructions and memory",
    detail:
      "A goal, standing instructions, and a memory with an index belong to the project. Every turn starts from them, whichever model runs it.",
  },
]

const groups = [
  {
    state: "waiting on you",
    dot: "bg-rose",
    thread: "Audit checkout accessibility",
    model: "gemini-3.1-pro",
  },
  {
    state: "ready for review",
    dot: "bg-sage",
    thread: "Add Apple Pay to checkout",
    model: "claude-sonnet-5-5",
  },
  {
    state: "working",
    dot: "bg-amber",
    thread: "Speed up the cart API",
    model: "gpt-6.3-astra",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="projects"
            title="One chat to ask in. A thread for every piece of work."
            lede="It follows the design of projects in Claude Code, down to the wakes and the trust levels. What changes is that nothing in it is tied to one model."
          />
        </Reveal>

        <div className="heading-gap grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <Reveal>
            <dl className="space-y-7">
              {parts.map((part) => (
                <div key={part.name}>
                  <dt className="font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-ink">
                    {part.name}
                  </dt>
                  <dd className="mt-1.5 text-[0.9375rem] text-dim">
                    {part.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08}>
            <CodeNode
              title="overview"
              meta={
                <span className="font-mono text-[0.6875rem] text-dim">
                  3 open
                </span>
              }
            >
              {groups.map((group, index) => (
                <span key={group.state}>
                  {index > 0 && "\n"}
                  <span className="text-dim">{group.state.toUpperCase()}</span>
                  {"\n  "}
                  <span
                    className={`inline-block size-2 rounded-full ${group.dot}`}
                  />{" "}
                  <span className="text-ink">{group.thread}</span>
                  {"\n    "}
                  <span className="text-amber">{group.model}</span>
                  {"\n"}
                </span>
              ))}
            </CodeNode>
            <p className="mt-4 text-center font-mono text-[0.6875rem] text-dim">
              three threads, three labs, one project
            </p>
          </Reveal>
        </div>

        {/* The same project in the app: the coordinator's chat, and the
            Overview grouping its threads by what they need from you. */}
        <Reveal className="heading-gap">
          <figure className="node overflow-hidden p-1.5 md:p-2">
            <ThemedShot
              name="oc-project"
              alt="The Checkout revamp project in OpenConvoy: the coordinator has started three threads, and the Overview on the right sorts them into waiting on you, ready for review and working."
              width={2880}
              height={1354}
              sizes="(min-width: 1280px) 76rem, 100vw"
              className="rounded-md md:rounded-sm"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
