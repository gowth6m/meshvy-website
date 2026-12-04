import { NextResponse } from "next/server"

import { latestRelease } from "@/lib/release"
import { site } from "@/lib/site"

// The DMG carries its version in its filename — Meshvy-0.13.0.dmg — so there is
// no fixed URL to link at. This hands the browser straight to the newest one.
export async function GET() {
  const release = await latestRelease()
  // Rate-limited, offline, or a release published without a disk image:
  // send them somewhere they can still finish the job by hand.
  return NextResponse.redirect(release?.dmg ?? site.releases, 302)
}
