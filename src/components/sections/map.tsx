import {
  ActivityIcon,
  ArrowLeftRightIcon,
  BoxesIcon,
  FileCodeIcon,
  GlobeIcon,
  MonitorIcon,
} from "lucide-react"

import CodeNode from "@/components/elements/code-node"
import FeatureRow from "@/components/elements/feature-row"
import Reveal from "@/components/elements/reveal"
import SectionHeading from "@/components/elements/section-heading"
import { site } from "@/lib/site"

const WORKSPACE = "payments-demo"
const REPOS = ["api", "web", "worker"]
const COLUMN = Math.max(...REPOS.map((name) => name.length), 10) + 2

// What one run of Draw map puts on the page. The same list the app's README
// gives, so the site and the product say the same thing.
const contents = [
  {
    icon: BoxesIcon,
    name: "The parts",
    detail:
      "The main pieces of the app, named in plain English — “Payments service”, not api/src — with one line on what each is for.",
  },
  {
    icon: FileCodeIcon,
    name: "Files and endpoints",
    detail:
      "Every file and route inside each part, with line counts. Open a part to see what it holds and who uses it.",
  },
  {
    icon: MonitorIcon,
    name: "The screens",
    detail: "What users and staff actually open, linked to the code behind it.",
  },
  {
    icon: ArrowLeftRightIcon,
    name: "Requests across repos",
    detail:
      "Which frontend calls which backend, traced from one repository into another.",
  },
  {
    icon: GlobeIcon,
    name: "Outside services",
    detail:
      "The other companies' systems your app relies on or reports to, so nothing it depends on is off the page.",
  },
  {
    icon: ActivityIcon,
    name: "Health",
    detail:
      "Things worth fixing, like a key left in code or an endpoint anyone can call.",
  },
]

const runNotes = [
  {
    term: "Claude draws it in the background",
    detail:
      "It runs headless, not in a terminal you have to watch. The workspace node shows a live line of what it is reading, with a stop button.",
  },
  {
    term: "It can read, and write the map. Nothing else.",
    detail:
      "The run may read your code, write the map's own files and run the map engine's scripts. Anything else is refused, since nobody is there to be asked.",
  },
  {
    term: "Refresh re-reads what changed",
    detail:
      "Right-click Refresh the map after a change lands, and only the parts it touched are read again.",
  },
  {
    term: "Nothing is committed, nothing leaves your Mac",
    detail:
      "The map is written to floorplan/ beside your repositories, never inside one, and is served from 127.0.0.1.",
  },
]

export default function MapSection() {
  return (
    <section id="map" className="section-padding overflow-hidden">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="the map"
            title="Every repo, read. One map of how it fits."
            lede="New to a codebase, or back after a month away? Draw map has Claude read every repository in the workspace and lay the app out the way you would explain it to someone: what the parts are, how they talk, and what to look at first."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="heading-gap grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
            {contents.map(({ icon: Icon, name, detail }) => (
              <li key={name} className="node p-6">
                <Icon className="size-4 text-mint" />
                <h3 className="mt-4">{name}</h3>
                <p className="mt-3 text-sm text-slate">{detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="container mt-24 md:mt-32">
        <FeatureRow
          eyebrow="drill in"
          title="Open any part to see what is inside, and who uses it."
          bleed="end"
          shot={{
            src: "/shots/map-service.png",
            alt: "The Payments service opened on the map: the Dashboard that uses it on the left, its front door and its Payments and Payouts modules inside, a hover card naming the file behind one, and a side panel with its files, lines, endpoints and languages.",
            width: 2880,
            height: 1800,
          }}
        >
          <p>
            Every card opens into the next level down: the app into its
            services, a service into its modules, a module into its files.
            Whatever calls it sits on the left, so you can see what a change
            reaches before you make it.
          </p>
          <p>
            Search files, routes and modules with{" "}
            <kbd className="chip text-paper">/</kbd>, follow a guided flow step
            by step, or ask the map a question in plain English and Claude
            answers from the code.
          </p>
        </FeatureRow>
      </div>

      <div className="container mt-24 md:mt-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
          <Reveal>
            <p className="eyebrow">how it is drawn</p>
            <h3 className="mt-4 font-display text-2xl leading-[1.15] font-semibold tracking-[-0.03em] md:text-[2rem]">
              One click, on your machine, with your Claude Code.
            </h3>
            <dl className="mt-8 space-y-7">
              {runNotes.map((note) => (
                <div key={note.term}>
                  <dt className="font-display text-[0.9375rem] font-semibold tracking-[-0.015em] text-paper">
                    {note.term}
                  </dt>
                  <dd className="mt-1.5 text-[0.9375rem] text-slate">
                    {note.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08}>
            <CodeNode title="on disk">
              <span className="text-paper">~/.meshvy/{WORKSPACE}/</span>
              {REPOS.map((name) => (
                <span key={name}>
                  {"\n  "}
                  <span className="text-mint">{name}/</span>
                  <span className="text-slate">
                    {" ".repeat(COLUMN - name.length - 1)}→ your repository
                  </span>
                </span>
              ))}
              {"\n  "}
              <span className="text-sand">floorplan/</span>
              <span className="text-slate">
                {" ".repeat(COLUMN - "floorplan".length - 1)}→ the map, outside
                every repo
              </span>
            </CodeNode>
            <p className="mt-6 text-sm text-slate">
              The map engine is{" "}
              <a
                href={site.floorplan}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm text-mint underline decoration-mint/40 underline-offset-4 transition-colors hover:decoration-mint focus-visible:ring-2 focus-visible:ring-mint focus-visible:outline-none"
              >
                Floorplan
              </a>{" "}
              (MIT), bundled in the app. It needs Node 18 or later and a
              signed-in Claude Code.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
