import { Fragment } from "react"
import Image from "next/image"
import { ArrowDownIcon } from "lucide-react"

import InstallCommand from "@/components/elements/install-command"
import ThemedShot from "@/components/elements/themed-shot"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

// Set as one string and split here, so the claim stays one editable sentence
// rather than a list of words somebody has to reassemble to read.
const HEADLINE = "One workspace for every AI model"

// 45ms a word: long enough to read as a sequence, short enough that the whole
// line — the page's largest paint — is up inside a second.
const WORD_STAGGER = 45

export default function Hero() {
  return (
    // The pill floats over this section rather than pushing it down, so the
    // top padding has to clear it and then leave the headline room to breathe:
    // 40px of air under a 88px headline read as crowding.
    //
    // `isolate` so the backdrop can sit at a negative z-index without falling
    // behind the canvas grid that the whole page is drawn on.
    //
    // Clipped on x only: the haze and the mesh are both wider than a narrow
    // window and would otherwise push the page sideways, but `overflow-hidden`
    // clips the y axis too, and it sheared the bloom under the board off at a
    // hard line. `clip` leaves the other axis visible, which `hidden` cannot.
    <section className="relative isolate overflow-x-clip pt-32 pb-16 md:pt-40 md:pb-24">
      {/*
        The backdrop: one knot, many threads, which is the product in a
        picture. Each theme gets its own render (charcoal or paper), masked
        into the page so it has no edge and never competes with the claim.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] md:h-[56rem]"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 85% at 50% 18%, #000 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 85% at 50% 18%, #000 30%, transparent 78%)",
        }}
      >
        <Image
          src="/art/threads-light.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-top opacity-70 dark:hidden"
        />
        <Image
          src="/art/threads-dark.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hidden object-cover object-top opacity-80 dark:block"
        />
        {/* A pool of the page's own ground behind the type, so the
            threads pass under the headline without crossing the lede. */}
        <div
          className="absolute inset-x-0 top-[6rem] h-[26rem] md:top-[8rem]"
          style={{
            background:
              "radial-gradient(ellipse 34% 48% at 50% 50%, color-mix(in oklab, var(--color-ground) 82%, transparent), transparent)",
          }}
        />
      </div>

      <div className="container">
        {/*
          The statement and the action, budgeted so the board below still
          breaks the fold on an 800px laptop. Everything here is sized against
          that: the claim gets two lines, the lede one sentence, and the
          command sits directly under them rather than after an essay.
        */}
        <div className="mx-auto max-w-5xl text-center">
          {/* The measure is in em, so it grows with the type and the claim
              holds at two lines instead of breaking to three on a wide
              window, where the font-size ramp outruns a fixed px cap. */}
          <h1 className="enter-words mx-auto max-w-[11.5em]">
            {HEADLINE.split(" ").map((word, index) => (
              /* The space is a text node between the words and never inside
                 one: two adjacent inline-blocks offer the line-breaker no
                 break opportunity, and the headline would set on one line at
                 any width. */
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

          <p className="enter mx-auto mt-5 max-w-2xl text-base text-dim delay-300 md:text-lg">
            A multi-model workspace for your Mac. Talk to a coordinator; it
            starts a thread for each piece of work, and each one runs on the
            model that suits it: Claude, GPT, Gemini, Grok, anything on
            OpenRouter, or a local model.
          </p>

          {/* gap-9 matches the mt-9 above the command, so the box sits in
              equal air rather than being crowded from below by the buttons. */}
          <div className="enter mx-auto mt-9 flex max-w-3xl flex-col items-stretch gap-9 delay-500">
            <InstallCommand />
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <a href={site.download}>
                  Download the DMG
                  <ArrowDownIcon data-icon="inline-end" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="#features">See how it works</a>
              </Button>
            </div>
          </div>

          {/* What the eyebrow used to claim, said where requirements belong. */}
          <p className="enter mt-5 font-mono text-xs text-dim delay-700">
            macOS 14 and later, Apple Silicon and Intel. You bring a signed-in
            agent CLI or an API key.
          </p>
        </div>
      </div>

      {/*
        The window, framed the way the app frames a panel and lit from underneath,
        so the first thing on the page is the thing you are installing.
      */}
      <div
        className="enter-board container mt-14 md:mt-20"
        style={{ animationDelay: "480ms" }}
      >
        {/* Capped rather than full-bleed: at 92rem the board outgrew every
            line of type above it and kept widening on a large monitor. The
            bloom rides this wrapper, never the figure, which clips. */}
        <div className="bloom mx-auto max-w-6xl">
          <figure className="node overflow-hidden p-1.5 md:p-2">
            <ThemedShot
              name="oc-queue"
              alt="An OpenConvoy project: the coordinator's chat on the left, having started three threads on Claude Sonnet, Gemini and GPT, and on the right a GPT thread working through its checklist with a message queued for its next turn."
              width={2880}
              height={1354}
              priority
              sizes="(min-width: 1024px) 72rem, 100vw"
              className="rounded-md md:rounded-sm"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
