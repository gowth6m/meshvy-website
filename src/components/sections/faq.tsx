import { PlusIcon } from "lucide-react"

import Reveal from "@/components/elements/reveal"
import JsonLd from "@/components/seo/json-ld"
import { faqs } from "@/lib/faq"
import { homeGraph } from "@/lib/structured-data"

// Native <details>, not the Radix accordion: every answer is in the HTML from
// the first byte, open or closed, so a crawler or an AI assistant reads all of
// them, and the section needs no JavaScript at all.
export default function Faq() {
  return (
    <section id="faq" className="section-padding">
      {/* The app and these questions as structured data, beside the copy
          they describe. */}
      <JsonLd data={homeGraph()} />
      <div className="container grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <h2 className="max-w-[8em]">
              Questions.{" "}
              <span className="text-dim/55">Answered before you install.</span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="border-t border-hair">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-hair [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-sm py-5 text-start text-ink transition-colors hover:text-cobalt focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:outline-none">
                  <h3 className="text-[1.125rem] font-medium tracking-[-0.015em]">
                    {faq.question}
                  </h3>
                  <PlusIcon
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-dim transition-transform duration-200 group-open:rotate-45"
                  />
                </summary>
                <p className="max-w-2xl pb-6 text-dim">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
