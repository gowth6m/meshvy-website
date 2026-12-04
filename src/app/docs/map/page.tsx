import type { Metadata } from "next"
import Image from "next/image"
import { InfoIcon } from "lucide-react"

import DocPage from "@/components/docs/doc-page"
import CodeNode from "@/components/elements/code-node"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { docsMetadata } from "@/lib/docs"
import { site } from "@/lib/site"

const HREF = "/docs/map"

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        <strong>Draw map</strong> on a workspace has Claude read every
        repository in it and draw how the app fits together. The map opens on
        the board, and you can ask it questions, follow a flow, or take the
        tour.
      </p>

      <figure className="node mt-8 overflow-hidden p-1.5">
        <Image
          src="/shots/map-overview.png"
          alt="The overview of a payments app's map: the Dashboard, Payments service, Background jobs and Partner systems as linked cards, with a side panel of counts, systems and guided flows."
          width={2880}
          height={1800}
          sizes="(min-width: 1024px) 48rem, 100vw"
          className="rounded-sm"
        />
      </figure>

      <h2 id="whats-on-it">What is on it</h2>
      <ul>
        <li>
          <strong>The parts</strong>, with plain-English names and one line on
          what each is for, grouped into the apps people use, what runs behind
          the scenes, and outside services.
        </li>
        <li>
          <strong>Every file and endpoint</strong> inside them, with line
          counts.
        </li>
        <li>
          <strong>The screens</strong> users and staff open.
        </li>
        <li>
          <strong>Requests from frontend to backend</strong>, traced across
          repositories.
        </li>
        <li>
          <strong>Outside services</strong> the app relies on.
        </li>
        <li>
          <strong>Health</strong>: things like keys left in code and endpoints
          anyone can call.
        </li>
      </ul>

      <h2 id="reading-it">Reading it</h2>
      <p>
        Every card opens into the next level down. A service shows what uses it
        on the left and what is inside it on the right, and the side panel lists
        its files, lines, endpoints and languages. Hover a card for the file
        behind it; double-click to open it.
      </p>

      <figure className="node mt-8 overflow-hidden p-1.5">
        <Image
          src="/shots/map-service.png"
          alt="The Payments service opened on the map, with the Dashboard that uses it, its front door, and its Payments and Payouts modules."
          width={2880}
          height={1800}
          sizes="(min-width: 1024px) 48rem, 100vw"
          className="rounded-sm"
        />
      </figure>

      <p>
        <strong>/</strong> searches files, routes and modules.{" "}
        <strong>Flows</strong> walks a path through the app step by step, and
        the box at the foot of the map asks Claude about the code in plain
        English.
      </p>

      <h2 id="drawing">Drawing and refreshing</h2>
      <p>
        Claude runs headless in the background, not in a terminal. While it
        draws, the workspace node shows a live line of progress, such as
        &ldquo;Reading server.js&rdquo;, with a stop button. When it finishes,
        the map opens in a node on the board.
      </p>
      <ul>
        <li>
          <strong>Map</strong> on the workspace node opens an existing map
          again.
        </li>
        <li>
          Right-click the workspace and choose <strong>Refresh the map</strong>{" "}
          to re-read only what changed.
        </li>
        <li>
          <strong>⌘K</strong> has <em>Draw the map</em>,{" "}
          <em>Refresh the map</em> and <em>Open the map</em>.
        </li>
      </ul>

      <Alert className="mt-6">
        <InfoIcon />
        <AlertTitle>What the run is allowed to do</AlertTitle>
        <AlertDescription>
          It may read your code, write the map&rsquo;s own files and run the map
          engine&rsquo;s scripts. Anything else is refused, since nobody is
          there to be asked.
        </AlertDescription>
      </Alert>

      <h2 id="where-it-lives">Where it lives</h2>
      <p>
        The map is written to <code>floorplan/</code> in the workspace folder,
        beside your repositories and outside every one of them, so nothing is
        committed. It is served from <code>127.0.0.1</code> and talks to nothing
        else.
      </p>

      <CodeNode title="on disk" className="mt-8">
        <span className="text-paper">~/.meshvy/payments-demo/</span>
        {["api", "web", "worker"].map((name) => (
          <span key={name}>
            {"\n  "}
            <span className="text-mint">{name}/</span>
            <span className="text-slate">
              {" ".repeat(11 - name.length)}→ your repository
            </span>
          </span>
        ))}
        {"\n  "}
        <span className="text-sand">floorplan/</span>
        <span className="text-slate"> → the map</span>
      </CodeNode>

      <h2 id="engine">The engine</h2>
      <p>
        The map is drawn by{" "}
        <a href={site.floorplan} target="_blank" rel="noreferrer">
          Floorplan
        </a>{" "}
        (MIT), bundled inside the app, so there is nothing extra to install
        apart from Node 18 or later. Meshvy finds Node on your <code>PATH</code>
        , or where Homebrew, Volta, nvm, mise or asdf put it.
      </p>
    </DocPage>
  )
}
