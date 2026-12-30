import { type LabName, LabTile } from "@/components/brand/lab-icon"
import Reveal from "@/components/elements/reveal"

// The ways in, with what each one needs. The vertical offsets stagger the
// row so it reads as a handful of icons put down on a desk, not a grid.
const ways: {
  lab: LabName
  name: string
  how: string
  offset: string
  rotate: number
}[] = [
  {
    lab: "claude",
    name: "Claude Code",
    how: "claude",
    offset: "lg:mt-0",
    rotate: -6,
  },
  { lab: "codex", name: "Codex", how: "codex", offset: "lg:mt-16", rotate: 4 },
  {
    lab: "antigravity",
    name: "Antigravity",
    how: "agy",
    offset: "lg:mt-4",
    rotate: -3,
  },
  {
    lab: "grok",
    name: "Grok Build",
    how: "grok",
    offset: "lg:mt-20",
    rotate: 7,
  },
  {
    lab: "openrouter",
    name: "OpenRouter",
    how: "an API key",
    offset: "lg:mt-8",
    rotate: -5,
  },
  {
    lab: "ollama",
    name: "Local models",
    how: "a local server",
    offset: "lg:mt-24",
    rotate: 5,
  },
]

export default function Subscriptions() {
  return (
    <section id="subscriptions" className="section-padding overflow-x-clip">
      <div className="container">
        <Reveal>
          <h2 className="max-w-[9em]">
            Bring your own <span className="text-cobalt">subscription.</span>
          </h2>
        </Reveal>

        <ul className="heading-gap grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-6">
          {ways.map((way, index) => (
            <li key={way.name} className={way.offset}>
              <Reveal delay={index * 0.05}>
                <LabTile
                  name={way.lab}
                  className="size-20 md:size-24"
                  style={{ rotate: `${way.rotate}deg` }}
                />
                <p className="mt-5 font-display text-base font-semibold tracking-[-0.015em] text-ink">
                  {way.name}
                </p>
                <p className="mt-0.5 font-mono text-xs text-dim">{way.how}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-20 grid gap-8 border-t border-hair pt-10 md:grid-cols-2 md:gap-16">
          <p className="lede">
            <strong>Sign in with the plan you have.</strong> Claude, OpenAI,
            Gemini and Grok each get a card in Settings → Accounts. Sign in
            through the lab&rsquo;s own CLI, or add an API key, and that
            lab&rsquo;s models show up in every picker.
          </p>
          <p className="text-[0.9375rem] text-dim md:pt-1.5">
            OpenConvoy never handles a sign-in itself. Anthropic, Google and xAI
            don&rsquo;t let other apps offer theirs, so the button opens the
            CLI&rsquo;s own sign-in, which finishes on the lab&rsquo;s page. API
            keys go to your login keychain and only to the provider they belong
            to.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
