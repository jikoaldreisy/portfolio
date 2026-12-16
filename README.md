# Jiko Aldrei Sy — portfolio

Personal portfolio. Next.js 16 (App Router), TypeScript, static export.

## Running it

```bash
npm install
npm run dev     # http://localhost:3100
npm run build   # static site in ./out
```

Bun works too — `bun run dev` and `bun run build` both run this project. If you
switch to `bun install`, delete `package-lock.json` and commit `bun.lock`
instead. Never keep both lockfiles.

`npm run build` writes a fully static site to `out/`. No Node runtime to host —
drop `out/` on Render, Cloudflare Pages, Netlify, or GitHub Pages.

## Editing content

**All copy lives in [`content/resume.ts`](content/resume.ts).** Components read
from it; none of them contain prose.

Two rules for that file:

1. Nothing goes in it that the resume does not support. No invented metrics, no
   invented projects, no employer product names.
2. **No specific part numbers or chip models.** The portfolio says what the work
   was; the resume carries the exact hardware.

To replace the resume PDF, drop a new file in `public/` and update
`profile.resume`.

## The design

An engineering console. Obsidian ground with a PCB grid, and three signal
colours that carry meaning rather than decoration:

| Token | Means |
| --- | --- |
| `--green` | device side, healthy state, primary accent |
| `--amber` | the seam between things, tooling |
| `--cyan` | the application layer, the screen end |

**Type** is split by role: Archivo for anything read as interface chrome,
JetBrains Mono for anything read as machine output. One face is the panel, the
other is the signal.

### Light and dark

Dark is the native state and lives in bare `:root`. Light is a **separately
tuned palette, not an inversion** — the dark accents sit at roughly 2:1 on
white, so each darkens to a 4.5:1+ counterpart (`#10b981` → `#047857`,
`#06b6d4` → `#0e7490`, `#f59e0b` → `#b45309`).

Three reader states are covered:

| State | How it resolves |
| --- | --- |
| Explicit choice | `data-theme="light"` / `"dark"` stamped on `<html>` |
| No choice, OS light | `@media (prefers-color-scheme: light)` |
| No choice, OS dark | bare `:root` |

The light block is **written twice on purpose** — once in the media query, once
under `[data-theme="light"]`. CSS cannot share one declaration block between a
media query and a plain selector, so keep the two in sync.

The toggle's sun/moon icons swap via CSS rather than React state, so the button
shows the right glyph on first paint, before hydration. A small inline script in
`layout.tsx` stamps a saved choice before paint to avoid a flash; that is why
`<html>` carries `suppressHydrationWarning`.

### Sections

- **Hero** — headline, four real metric tiles, and the **signal path**: four
  stages from the real-time loop out to the screen. Click a stage to see what
  crosses it; the DEVICE/APP toggle dims the half you are not asking about.
- **Embedded systems** and **Web applications** — two sections rather than one
  filtered grid, matching the device-to-screen argument the hero makes. Each
  project carries `group: "device" | "app"` in `resume.ts`, which is what sorts
  it into a section. Cards open an inspector with the problem, what you did,
  the hard part, the result, and how it flowed; add a `shots` array to show
  screenshots there (see `public/work/README.md`).
- **Layer explorer** — L1 board bring-up through L5 application layer. Arrow
  keys move through it.
- **Console** — a working terminal (`help`, `whoami`, `work`, `stack`, `path`,
  `edu`, `contact`, `resume`, `clear`) beside a contact panel. Real `mailto:`
  and `tel:` links, not a form that pretends to send.

There is no work-history section on the page. The roles and the degree still
live in `resume.ts` and are reachable through the console's `path` and `edu`
commands, and in full in the resume PDF.

## Structure

```
app/
  layout.tsx     fonts, metadata, Person JSON-LD, pre-paint view-mode script
  page.tsx       section assembly
  globals.css    both token sets, reset, shared atoms
components/
  SiteHeader     sticky nav, scroll spy, session telemetry
  Hero           headline, metric tiles
  SignalPath     the interactive four-stage diagram
  Work           filterable matrix + focus-trapped inspector dialog
  LayerExplorer  L1-L5 with keyboard navigation
  Console        terminal + direct-contact panel
  Icon           inline SVG icon set
  useActiveSection  IntersectionObserver scroll spy
content/
  resume.ts      every word on the site
```

Styling is CSS Modules, one file per component, plus a small set of shared
atoms (`.card`, `.chip`, `.btn`, `.secHead`) in `globals.css`.

## Gotchas worth knowing before you edit

- **The page ground lives on `<html>`, not `<body>`.** When the root has no
  background, body's background propagates to the canvas and body is treated as
  having none, which makes the painted colour lag behind the tokens feeding it.
  Owning it on `html` avoids the propagation entirely.
- **Every grid container sets `min-width: 0` on its children.** Grid items
  default to `min-width: auto`, so the widest min-content inside them (a long
  label, a mono code line) widens the track and pushes the page past the
  viewport on mobile — invisibly, because `overflow-x: clip` hides it. The rule
  appears in `page.module.css` (`.stack`, `.consoleGrid`), `Work.module.css`
  (`.grid`) and `LayerExplorer.module.css` (`.layout`). Add it to any new grid.
- **`overflow-x: clip` is on both `html` and `body`.** Overflow on `body` alone
  propagates to the viewport and leaves `body` itself unclipped.
- **Icons are inline SVG, not an icon CDN.** Six paths, shipped with the page,
  so they can never fail to load or pull in a third-party host.
- **Motion respects `prefers-reduced-motion`.**
- **The Next.js badge is development-only.** It never appears in `next build`
  output. `devIndicators: false` in `next.config.mjs` also removes it from the
  local dev server.
- `metadataBase` in [`app/layout.tsx`](app/layout.tsx) is a placeholder
  (`jikoaldreisy.com`). Point it at the real domain before launch.
