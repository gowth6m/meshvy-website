import type { Metadata } from "next"

import DocPage from "@/components/docs/doc-page"
import CodeNode from "@/components/elements/code-node"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { docsMetadata } from "@/lib/docs"

const HREF = "/docs/models"

const runtimes = [
  {
    name: "Claude Code",
    how: "claude -p --output-format stream-json",
    needs: "claude, signed in",
  },
  { name: "Codex", how: "codex exec --json", needs: "codex, signed in" },
  {
    name: "Antigravity",
    how: "agy -p --output-format stream-json",
    needs: "agy, signed in",
  },
  {
    name: "Grok Build",
    how: "grok -p --output-format streaming-json",
    needs: "grok, signed in",
  },
  {
    name: "API",
    how: "OpenConvoy's own agent loop",
    needs: "an API key, or a local server",
  },
]

const keys = [
  { provider: "Anthropic", variable: "ANTHROPIC_API_KEY" },
  { provider: "OpenAI", variable: "OPENAI_API_KEY" },
  { provider: "Google", variable: "GEMINI_API_KEY" },
  { provider: "xAI", variable: "XAI_API_KEY" },
  { provider: "OpenRouter", variable: "OPENROUTER_API_KEY" },
  { provider: "Local server", variable: "OPENCONVOY_LOCAL_URL" },
]

export const metadata: Metadata = docsMetadata(HREF)

export default function Page() {
  return (
    <DocPage href={HREF}>
      <p>
        The coordinator and every thread each run on one model, and any of them
        can be changed at any time. OpenConvoy can run a model five ways.
      </p>

      <div className="mt-6 overflow-hidden rounded-xl border border-hair bg-panel">
        <Table>
          <TableBody>
            {runtimes.map((runtime) => (
              <TableRow key={runtime.name}>
                <TableCell className="text-ink">{runtime.name}</TableCell>
                <TableCell className="font-mono text-xs text-cobalt">
                  {runtime.how}
                </TableCell>
                <TableCell className="whitespace-normal text-dim">
                  {runtime.needs}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <h2 id="accounts">Accounts</h2>
      <p>
        <strong>OpenConvoy → Settings → Accounts</strong> has a card for Claude,
        OpenAI, Gemini and Grok. Each one connects the lab two ways: your
        subscription, through the lab&rsquo;s own CLI (Claude Code, Codex,
        Antigravity or Grok Build), or an API key, with a link to where the key
        is made. Either one makes that lab&rsquo;s models available to the
        coordinator and threads, and the card shows whether you are signed in
        and on which plan.
      </p>
      <p>
        OpenConvoy never handles a subscription sign-in itself. Anthropic, Google
        and xAI don&rsquo;t let other apps offer their sign-in, so the button
        opens the CLI&rsquo;s own sign-in in Terminal, which finishes on the
        lab&rsquo;s page, and OpenConvoy checks again when you come back.
      </p>

      <h2 id="cli">Agent CLIs</h2>
      <p>
        A CLI runs headless with your own sign-in and subscription, and with its
        own tools for reading, editing and running code. OpenConvoy resumes the same
        CLI session on each turn, and gives it the project tools through{" "}
        <code>OpenConvoy mcp</code>, an MCP server inside the app binary that
        forwards each call to the app over a Unix socket. OpenConvoy looks for the
        CLIs on your PATH and in the usual install folders;{" "}
        <strong>OpenConvoy → Settings</strong> shows which it found.
      </p>

      <h2 id="api">API models</h2>
      <p>
        For an API model, OpenConvoy runs the agent loop itself, with tools to read,
        write, edit, list and search files and run commands, all confined to the
        thread&rsquo;s folder. It speaks Anthropic&rsquo;s Messages API, Chat
        Completions (OpenAI, OpenRouter, and local servers such as Ollama or LM
        Studio), Gemini&rsquo;s API and xAI&rsquo;s API for Grok.
      </p>
      <p>
        Add keys in <strong>OpenConvoy → Settings → Accounts</strong>; they are kept
        in your login keychain. A key in the environment works too:
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-hair bg-panel">
        <Table>
          <TableBody>
            {keys.map((key) => (
              <TableRow key={key.provider}>
                <TableCell className="text-ink">{key.provider}</TableCell>
                <TableCell className="text-end font-mono text-[0.8125rem] text-cobalt">
                  {key.variable}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <h2 id="picker">The model picker</h2>
      <p>
        Click any model badge to change it. The picker merges each
        provider&rsquo;s own model list with what each CLI offers, and only
        lists models that can call tools. OpenRouter&rsquo;s list needs no key
        to fetch, so you can see all of it before deciding to add one. Models
        you can&rsquo;t run yet are hidden unless you ask to see them.
      </p>

      <h2 id="choosing">How a thread&rsquo;s model is chosen</h2>
      <ol>
        <li>
          The model you name, if you ask for one (&ldquo;use GPT for
          this&rdquo;).
        </li>
        <li>
          One of the project&rsquo;s <em>other models threads may use</em>, if
          the coordinator decides the task suits it.
        </li>
        <li>Otherwise, the project&rsquo;s thread model.</li>
      </ol>
      <p>The coordinator names a model by its spec:</p>
      <CodeNode className="mt-6">
        <span className="text-ink">claude-code:claude-sonnet-5-5</span>
        <span className="text-dim">{"        "}# Claude Code CLI</span>
        {"\n"}
        <span className="text-ink">codex:gpt-6.2-sol</span>
        <span className="text-dim">{"                    "}# Codex CLI</span>
        {"\n"}
        <span className="text-ink">google:gemini-3.1-pro</span>
        <span className="text-dim">{"                "}# Gemini API</span>
        {"\n"}
        <span className="text-ink">openrouter:deepseek/deepseek-v4.1</span>
        <span className="text-dim">{"    "}# through OpenRouter</span>
      </CodeNode>
      <p>
        Changing a thread to another CLI starts a fresh CLI session, because one
        CLI can&rsquo;t resume another&rsquo;s; the thread&rsquo;s own messages
        and checklist carry over.
      </p>
    </DocPage>
  )
}
