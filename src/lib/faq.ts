import { site } from "@/lib/site"

export type Faq = {
  question: string
  /** Plain text: the page, the FAQPage structured data and llms.txt all read it. */
  answer: string
}

/*
  The questions people put to a search box or an AI assistant before they
  install. One list, read by the FAQ section on the home page, its FAQPage
  JSON-LD and /llms.txt, so the three never disagree. Every answer has to stand
  on its own: an assistant quotes one, not the page around it.
*/
export const faqs: Faq[] = [
  {
    question: "What is OpenConvoy?",
    answer:
      "OpenConvoy is a native macOS app for working with AI coding agents. You talk to one coordinator; it starts a thread for each piece of work, and each thread runs on the model that suits it, in its own git worktree, with a checklist you can watch. It works like a project in Claude, but any model can run the coordinator or a thread.",
  },
  {
    question: "Which AI models does OpenConvoy support?",
    answer:
      "Claude, GPT, Gemini, Grok, every tool-calling model on OpenRouter, and local models. It runs Claude Code, Codex, Antigravity and Grok Build through your own sign-in, and runs its own agent loop for API keys from Anthropic, OpenAI, Google, xAI and OpenRouter, or for a local server such as Ollama or LM Studio.",
  },
  {
    question:
      "Can I use my Claude, ChatGPT, Gemini or Grok subscription instead of an API key?",
    answer:
      "Yes. Sign in to the lab's own CLI (Claude Code, Codex, Antigravity or Grok Build) and OpenConvoy runs it headless with that subscription. OpenConvoy never handles the sign-in itself: the button opens the CLI's own sign-in, which finishes on the lab's page.",
  },
  {
    question: "Can different threads use different models at the same time?",
    answer:
      'Yes. The coordinator and every thread each run on their own model. Pick a default for threads, name another in a message ("use GPT for this"), or list models the coordinator may choose by itself, such as a cheap one for a quick lookup. A Claude coordinator can start a Gemini thread, and the Gemini thread reports back the same way.',
  },
  {
    question: "Is OpenConvoy free?",
    answer:
      "Yes, OpenConvoy is free to download and use. You pay only the model providers you choose, through the subscriptions you already have or your API usage.",
  },
  {
    question: "Is OpenConvoy open source?",
    answer:
      "It is source-available, not open source. The full source is public on GitHub, and you may run, fork and modify it for your own use, including at work. You may not redistribute it or offer it to others as a service.",
  },
  {
    question: "Does OpenConvoy run on Windows or Linux?",
    answer:
      "No. OpenConvoy is a native Mac app written in Swift and SwiftUI. It needs macOS 14 or later and runs on Apple Silicon and Intel Macs.",
  },
  {
    question:
      "How is OpenConvoy different from running Claude Code in a terminal?",
    answer:
      "A terminal runs one agent on one checkout. OpenConvoy runs many at once: the coordinator splits your request into threads, each thread gets its own git worktree so agents never edit the same files, and the Overview groups every thread by what it needs from you. You can also mix models, for example Claude Code for one thread and Codex or Gemini for another.",
  },
  {
    question: "Will the agents push to my repository without asking?",
    answer:
      "OpenConvoy itself only ever adds a git worktree for each thread, on a new openconvoy/… branch, and never switches or changes your own checkout. A thread can commit, push its branch and open a pull request when you or the project's instructions ask, and every push happens in a thread you can watch, stop and review.",
  },
  {
    question: "How do I install OpenConvoy?",
    answer: `Run ${site.install} in Terminal, or download the signed and notarised DMG from openconvoy.com. The script checks the download against the published SHA-256 and installs to /Applications; run it again to update.`,
  },
  {
    question: `Is OpenConvoy the same app as ${site.formerName}?`,
    answer: `Yes. OpenConvoy was called ${site.formerName} up to version 1.7. ${site.formerName} cannot update itself to OpenConvoy, so install OpenConvoy fresh; the Updating docs say how to keep your projects.`,
  },
]
