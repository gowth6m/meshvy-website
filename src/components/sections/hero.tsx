import { Fragment } from "react"
import Image from "next/image"
import { ArrowDownIcon } from "lucide-react"

import HeroMesh from "@/components/elements/hero-mesh"
import InstallCommand from "@/components/elements/install-command"
import { Button } from "@/components/ui/button"
import { latestRelease } from "@/lib/release"
import { site } from "@/lib/site"

// Set as one string and split here, so the claim stays one editable sentence
// rather than a list of words somebody has to reassemble to read.
const HEADLINE = "Connect your repos. Claude draws how your app works."

// 45ms a word: long enough to read as a sequence, short enough that the whole
// line — the page's largest paint — is up inside a second.
const WORD_STAGGER = 45

export default async function Hero() {
  const release = await latestRelease()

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
        The backdrop: the app's own canvas, live. Nodes in the margins, edges
        drawing themselves in as the page lands, and work moving along them.
        Masked away from the centre so it never competes with the claim.
      */}
      {/* Only from md up: the mesh lives in the page's side margins, and a
          phone has none — `slice` crops a 390px window straight through the
          masked-out centre and leaves one stray arc under the nav. */}
      <HeroMesh className="absolute inset-x-0 top-0 -z-10 hidden h-[54rem] md:block" />

      {/* The mint light under the canvas, drifting. It is the same colour the
          board below is lit with, so the two read as one light source. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[32rem] w-[52rem] -translate-x-1/2 animate-haze rounded-full opacity-70 blur-3xl motion-reduce:animate-none"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in oklab, var(--color-mint) 14%, transparent), transparent 68%)",
        }}
      />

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
          <h1 className="enter-words mx-auto max-w-[15em]">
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

          <p className="enter mx-auto mt-5 max-w-2xl text-base text-slate delay-300 md:text-lg">
            Add the repositories your app is built from, and Claude reads every
            one of them and draws an interactive map: the parts, the screens,
            the endpoints, the requests between repos, and what to fix first.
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
          <p className="enter mt-5 font-mono text-xs text-slate delay-700">
            {release && (
              <>
                <a
                  href={release.url}
                  className="rounded-sm text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint focus-visible:ring-2 focus-visible:ring-mint focus-visible:outline-none"
                >
                  v{release.version}
                </a>
                {" · "}
              </>
            )}
            macOS 14 and later, Apple Silicon and Intel. You bring Claude Code.
          </p>
        </div>
      </div>

      {/*
        The board, framed the way the app frames a node and lit from underneath,
        so the first thing on the page is the thing you are installing. It
        arrives tilted and levels off, which is what makes it read as a surface
        being set down on the canvas rather than a picture fading up.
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
            <Image
              src="/shots/map-overview.png"
              alt="A Meshvy map of a payments app: the Dashboard, the Payments service, Background jobs and Partner systems drawn as linked cards with a plain-English line each, and a side panel counting its files, lines and endpoints, listing its systems and a guided flow."
              width={2880}
              height={1800}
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
