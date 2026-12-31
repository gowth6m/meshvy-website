import type { Metadata } from "next"

import Footer from "@/components/layout/footer"
import Navbar from "@/components/layout/navbar"
import Faq from "@/components/sections/faq"
import Hero from "@/components/sections/hero"
import Install from "@/components/sections/install"
import Mac from "@/components/sections/mac"
import Models from "@/components/sections/models"
import Projects from "@/components/sections/projects"
import Safety from "@/components/sections/safety"
import Subscriptions from "@/components/sections/subscriptions"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({ path: "/" })

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        {/* The nav has one Features entry, and these two sections are what
            it covers: the anchor is the region, not whichever of them happens
            to come first. Each keeps its own id for the footer's deep links. */}
        <div id="features">
          <Projects />
          <Subscriptions />
          <Models />
        </div>
        <Mac />
        <Safety />
        <Faq />
        <Install />
      </main>
      <Footer />
    </>
  )
}
