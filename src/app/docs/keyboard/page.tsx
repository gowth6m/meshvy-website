import type { Metadata } from "next"

import DocPage from "@/components/docs/doc-page"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { docsMetadata } from "@/lib/docs"

const HREF = "/docs/keyboard"

const shortcuts = [
  { action: "New project", keys: "⇧⌘N" },
  { action: "Project settings", keys: "⇧⌘," },
  { action: "Send a message", keys: "⌘↩" },
  { action: "Next thread waiting on you", keys: "⌥⌘N" },
  { action: "Settings: API keys, local server, CLIs", keys: "⌘," },
]

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        The shortcuts in the app&rsquo;s menus. Return adds a new line in a
        message; ⌘↩ sends it.
      </p>

      <div className="mt-8 overflow-hidden rounded-xl border border-hair bg-panel">
        <Table>
          <TableBody>
            {shortcuts.map((shortcut) => (
              <TableRow key={shortcut.action}>
                <TableCell className="text-paper">{shortcut.action}</TableCell>
                <TableCell className="text-end font-mono text-[0.8125rem] text-mint">
                  {shortcut.keys}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </DocPage>
  )
}
