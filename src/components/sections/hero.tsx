import { Fragment } from "react"
import { ArrowUpRightIcon } from "lucide-react"

import LabIcon, { LabTile } from "@/components/brand/lab-icon"
import InstallCommand from "@/components/elements/install-command"
import ThemedShot from "@/components/elements/themed-shot"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"
import { externalLink } from "@/lib/utils"

// Set as one string and split here, so the claim stays one editable sentence
// rather than a list of words somebody has to reassemble to read.
const HEADLINE = "One workspace for every AI model."

// 45ms a word: long enough to read as a sequence, short enough that the whole
// line — the page's largest paint — is up inside a second.
const WORD_STAGGER = 45

// The labs around the window, each tilted a little as if dropped there.
// Positions are percentages of the stage, so they hold their places as it
// scales; the stage is hidden below lg, where the window sits flat instead.
const tiles = [
  { name: "claude", left: "14%", top: "0%", size: "size-24", rotate: -10 },
  { name: "openai", left: "40%", top: "4%", size: "size-20", rotate: 8 },
  { name: "gemini", left: "0%", top: "70%", size: "size-20", rotate: -6 },
  { name: "grok", left: "60%", top: "-2%", size: "size-16", rotate: 12 },
  { name: "openrouter", left: "48%", top: "84%", size: "size-20", rotate: -8 },
] as const

export default function Hero() {
  return (
    // Clipped on x only: the window runs off the right edge on purpose, and
    // `overflow-hidden` would clip its shadow off the bottom too.
    <section className="relative overflow-x-clip pt-16 pb-12 md:pt-24 md:pb-16">
      <div className="container grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8">
        <div className="relative z-10">
          {/* The measure is in em, so the claim keeps its three lines as
              the type grows rather than reflowing on a wide window. */}
          <h1 className="enter-words max-w-[8.5em] text-[clamp(3rem,4.2vw+1rem,6rem)]">
            {HEADLINE.split(" ").map((word, index) => (
              /* The space is a text node between the words and never inside
                 one: two adjacent inline-blocks offer the line-breaker no
                 break opportunity. */
              <Fragment key={`${word}-${index}`}>
                {index > 0 && " "}
                <span
                  className="enter-word"
                  style={{ animationDelay: `${index * WORD_STAGGER}ms` }}
                >
                  {word}
                </span>
              </Fragment>
            ))}
          </h1>

          <p className="enter lede mt-8 max-w-[34rem] delay-300">
            Talk to one coordinator. It starts a thread for each piece of work,
            and <strong>every thread runs on the model that suits it</strong>:
            Claude, GPT, Gemini, Grok, OpenRouter or a local model, through{" "}
            <strong>the subscriptions you already pay for</strong>.
          </p>

          <div className="enter mt-10 flex max-w-[34rem] flex-col gap-3 delay-500">
            <Button asChild size="lg" className="h-13 rounded-xl text-base">
              <a href={site.download}>
                <AppleGlyph className="size-4.5" />
                Download for macOS
              </a>
            </Button>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
              <InstallCommand compact />
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-13 rounded-xl px-5"
              >
                <a href={site.repo} {...externalLink("Read the source")}>
                  Read the source
                  <ArrowUpRightIcon data-icon="inline-end" />
                </a>
              </Button>
            </div>
          </div>

          <p className="enter mt-6 font-mono text-xs text-dim delay-700">
            macOS 14+ · Apple Silicon and Intel · Signed and notarised
          </p>
        </div>

        {/* The window, tilted back into the page with the labs floating
            round it. Below lg it lies flat under the copy. */}
        <div
          className="enter-board relative lg:-me-[22vw] lg:h-[40rem]"
          style={{ animationDelay: "420ms" }}
        >
          <div className="relative lg:absolute lg:inset-y-0 lg:start-[8%] lg:w-[64rem] lg:[perspective:2400px]">
            <figure className="node overflow-hidden p-1.5 lg:absolute lg:top-[12%] lg:w-full lg:origin-left lg:[transform:rotateY(-16deg)_rotateX(6deg)_rotateZ(-2deg)]">
              <ThemedShot
                name="oc-queue"
                alt="An OpenConvoy project: the coordinator's chat on the left, having started three threads on Claude Sonnet, Gemini and GPT, and on the right a GPT thread working through its checklist with a message queued for its next turn."
                width={2880}
                height={1354}
                priority
                sizes="(min-width: 1024px) 64rem, 100vw"
                className="rounded-md"
              />
            </figure>
          </div>

          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 hidden lg:block"
          >
            {tiles.map((tile, index) => (
              <LabTile
                key={tile.name}
                name={tile.name}
                className={`float-tile absolute ${tile.size}`}
                style={{
                  left: tile.left,
                  top: tile.top,
                  rotate: `${tile.rotate}deg`,
                  animationDelay: `${600 + index * 90}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* The labs again for a narrow screen, as a row under the window. */}
      <ul
        aria-label="Works with"
        className="container mt-10 flex flex-wrap gap-3 lg:hidden"
      >
        {tiles.map((tile) => (
          <li key={tile.name}>
            <span className="inline-flex size-11 items-center justify-center rounded-[28%] border border-hair bg-panel text-ink">
              <LabIcon name={tile.name} className="size-5" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="currentColor"
      className={className}
    >
      <path d="M16.37 12.74c-.02-2.28 1.86-3.38 1.95-3.43a4.2 4.2 0 0 0-3.3-1.79c-1.4-.14-2.74.83-3.45.83-.72 0-1.81-.81-2.98-.79a4.42 4.42 0 0 0-3.73 2.27c-1.6 2.77-.41 6.86 1.14 9.1.76 1.1 1.66 2.33 2.84 2.29 1.14-.05 1.57-.74 2.95-.74 1.37 0 1.76.74 2.97.71 1.23-.02 2-1.11 2.75-2.22a9.7 9.7 0 0 0 1.25-2.56 3.97 3.97 0 0 1-2.39-3.67ZM14.1 6.04A3.95 3.95 0 0 0 15.03 3a4.03 4.03 0 0 0-2.6 1.35 3.78 3.78 0 0 0-.96 2.92 3.33 3.33 0 0 0 2.63-1.23Z" />
    </svg>
  )
}
