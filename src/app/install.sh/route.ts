import { NextResponse } from "next/server"

import { site } from "@/lib/site"

const SCRIPT = `https://raw.githubusercontent.com/${site.owner}/${site.repoName}/main/Scripts/install.sh`

// A short, branded address for the install script, so the one-liner fits on
// one line: `curl -fsSL https://openconvoy.com/install.sh | bash`. curl's -L
// follows this to the script in the repository, which stays the one source.
export function GET() {
  return NextResponse.redirect(SCRIPT, 302)
}
