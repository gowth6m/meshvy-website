# OpenConvoy website

The landing site for [OpenConvoy](https://github.com/gowth6m/openconvoy) — a native
macOS app for running coding agents across several repositories at once, on an
infinite canvas.

One page. Everything on it is drawn from the app's own README, so the site and
the product say the same thing.

## Running it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| | |
|---|---|
| `npm run dev` | dev server (Turbopack) |
| `npm run build` | production build |
| `npm run lint` | eslint |
| `npm run typecheck` | tsc, no emit |
| `npm run format` | prettier |

## How it is put together

- **Next.js 16** (App Router), **Tailwind 4**, **shadcn/ui**. Scaffolded from
  the Nacre template; everything below `src/` is this project's own.
- `src/lib/site.ts` holds every brand fact the page renders — the install
  command, the repo and release URLs, the platform line. Change the one-liner
  there and both places it appears follow.
- `src/app/globals.css` holds the design tokens. The palette is the app's own
  (`Packages/DesignSystem/.../Theme.swift` in the app repo): warm charcoal in
  dark (`--color-ground` `#262624`), paper and ink in light (`#FAF9F5`,
  `#1F1E1D`), and cobalt (`--color-cobalt` `#5B7CFA`, `#3D5FE0` on light)
  as the one accent. The site follows the system appearance: the dark values
  sit in `@theme`, and the light ones override the same variables under
  `prefers-color-scheme: light`. The one other accent is `--color-amber`, for
  a string: a model id, a path you would type.
- Sections live in `src/components/sections/`, one file each, composed in
  `src/app/page.tsx`.

### The canvas

The structural idea is that the page is the app's canvas. `.canvas` paints the
dot field, `.node` is the card chrome (hairline, panel fill, title bar), and
`.bloom` is the cobalt glow under a screenshot.

### Images

`public/shots/` holds real captures of the app, each as a `-light` and a
`-dark` PNG; `ThemedShot` shows the one that matches the page. The app can draw
its own with `OpenConvoy --snapshot out.png [--thread ID]`. Replace a file in place
and the page picks it up.

`public/art/` holds the artwork (the threads behind the hero, the stones in
*Any model*, the glow behind *Install*), generated with Higgsfield (the clay originals were shifted to cobalt). It is
decoration only, never a stand-in for the product. `public/brand/` holds the mark and app icon — `mark.svg` for light
grounds, `mark-on-dark.svg` for dark, `mark-mono.svg` for one ink, plus the two
app icons (`app-icon` on charcoal, `app-icon-cobalt`). All of them are written
by `node tools/render/mark.mjs <dir>` from one set of numbers: an O linked with
a C, the O breaking into a convoy of dots. Nothing on the page loads them: the
mark is drawn inline by `src/components/brand/mark.tsx` so it can take
`currentColor` and pulse its convoy. They are there to hand out and to render
from.

`public/og-image.png` and the favicons are rendered from `tools/render/` — see
the README there, and re-render them if the headline or the mark changes.

### Fonts and type

Two voices, matching the app: **Host Grotesk** for everything spoken, and
**JetBrains Mono** for everything the machine says — branch names, paths,
shortcuts, status, figures and every section eyebrow.

## Deploying

Works on Vercel with no configuration. Set `NEXT_PUBLIC_SITE_URL` to the
production domain anywhere else; see `.env.example`.
