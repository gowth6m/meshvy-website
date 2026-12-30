import type { Metadata } from "next"
import { ArrowDownIcon } from "lucide-react"

import DocPage from "@/components/docs/doc-page"
import CodeNode from "@/components/elements/code-node"
import InstallCommand from "@/components/elements/install-command"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { docsMetadata } from "@/lib/docs"
import { site } from "@/lib/site"

const HREF = "/docs/install"

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{site.platform}</Badge>
        <Badge variant="secondary">Universal — Apple Silicon and Intel</Badge>
        <Badge variant="secondary">Signed and notarised</Badge>
      </div>

      <p>
        OpenConvoy needs at least one way to run a model: a signed-in{" "}
        <a href={site.claudeCode} target="_blank" rel="noreferrer">
          Claude Code
        </a>
        , Codex, Antigravity or Grok Build, or an API key you add in{" "}
        <strong>Settings → Accounts</strong>. There is nothing to sign in to for
        OpenConvoy itself.
      </p>

      <h2 id="installing">Installing</h2>

      <Tabs defaultValue="script" className="mt-6">
        <TabsList>
          <TabsTrigger value="script">One command</TabsTrigger>
          <TabsTrigger value="dmg">The DMG</TabsTrigger>
        </TabsList>

        <TabsContent value="script" className="mt-5">
          <InstallCommand />
          <p>
            It downloads the latest release, checks it against the published
            SHA-256, installs to <code>/Applications</code> and clears the
            quarantine flag. Run it again to update, or set a prefix to put it
            somewhere else:
          </p>
          <CodeNode className="mt-5">
            <span className="text-cobalt">PREFIX</span>
            <span className="text-dim">=</span>
            <span className="text-amber">~/Applications</span>
            <span className="text-dim">
              {" "}
              curl -fsSL &hellip;/install.sh | bash
            </span>
          </CodeNode>
        </TabsContent>

        <TabsContent value="dmg" className="mt-5">
          <p className="mt-0">
            Open the disk image and drag OpenConvoy to Applications. The download
            link resolves to the newest release at the moment you click it.
          </p>
          <Button asChild className="mt-6">
            <a href={site.download}>
              Download the DMG
              <ArrowDownIcon data-icon="inline-end" />
            </a>
          </Button>
        </TabsContent>
      </Tabs>

      <h2 id="verifying">Verifying the build</h2>
      <p>
        Releases are signed with a Developer ID and notarised by Apple, so a
        download opens without a warning. The release workflow gates on proving
        it rather than trusting that the signing secrets were set, and the
        script it gates on ships with the source, so you can run the same check
        yourself:
      </p>
      <CodeNode className="mt-6">
        <span className="text-dim">./Scripts/verify-release.sh </span>
        <span className="text-amber">/Applications/OpenConvoy.app</span>
      </CodeNode>

      <h2 id="first-run">First run</h2>
      <p>
        If you used 0.13, each workspace is already a project. Otherwise make
        one with <strong>New Project</strong>: give it a name, add the folders
        it works in, and pick models. Then ask the coordinator for something.
      </p>
      <p>
        Claude Code asks you to trust a folder it has not seen. Run{" "}
        <code>claude</code> once in each project folder first, or the first
        thread there may stop on that prompt.
      </p>

      <h2 id="troubleshooting">Troubleshooting</h2>

      <Accordion type="single" collapsible className="mt-6">
        <AccordionItem value="quarantine">
          <AccordionTrigger>
            &ldquo;Apple could not verify OpenConvoy is free of malware&rdquo;
          </AccordionTrigger>
          <AccordionContent>
            Builds before 0.10.1 were unsigned, and macOS refuses the first
            launch of one. Update to a current release — or clear the flag it
            was downloaded with:{" "}
            <code>xattr -dr com.apple.quarantine /Applications/OpenConvoy.app</code>
            .
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="claude">
          <AccordionTrigger>
            A thread fails as soon as it starts
          </AccordionTrigger>
          <AccordionContent>
            For a CLI model, the CLI has to be installed and signed in: run{" "}
            <code>claude</code>, <code>codex</code>, <code>agy</code> or{" "}
            <code>grok</code> once in a terminal and finish the sign-in, or use
            the sign-in button in <strong>Settings → Accounts</strong>. For an
            API model, check its key in <strong>OpenConvoy → Settings</strong>. The
            thread&rsquo;s chat shows the error the model returned.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="building">
          <AccordionTrigger>Building it yourself</AccordionTrigger>
          <AccordionContent>
            macOS 14+ and a Swift 6 toolchain. Xcode is not needed — the
            compiler and SDK from the Command Line Tools are enough, and{" "}
            <code>./Scripts/build-app.sh</code> produces a universal bundle. The
            full instructions are in the{" "}
            <a href={site.readme} target="_blank" rel="noreferrer">
              repository README
            </a>
            .
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </DocPage>
  )
}
