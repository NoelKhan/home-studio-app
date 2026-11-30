# Home Studio

A photography workbench for small spaces. Plan a shoot, sketch the lighting to scale, work out the
exposure, and look things up, all in the browser with nothing to sign up for.

- **Shoot planner.** Start from a shot list (headshots, product, food, self-portrait, portfolio)
  and get golden-hour and sunrise times for the place and date, a linked lighting diagram, camera,
  light and backdrop choices, a shot list you can add poses to, a pre-shoot checklist, and notes.
  It flags when your start time falls in golden or blue hour, prints cleanly, and backs up to a
  JSON file.
- **Lighting diagrams.** Drag softboxes, umbrellas, strips, speedlights, ring lights, windows,
  reflectors, V-flats and backdrops around a room the size of yours. Every light's distance to the
  subject and its key-to-fill ratio (from power and the inverse-square law) update as you move
  things. Lights can stay aimed at the subject automatically. Six classic setups to start from;
  export as PNG, SVG or JSON. Works with the keyboard too.
- **Calculators.** Exposure (equivalents, scene EVs, ND filters), depth of field and hyperfocal
  distance, lens angle of view and "will this shot fit in my room", golden hour and sun direction,
  sharp-star limits (NPF and 500 rules), flash guide numbers, print sizes, and time-lapse planning.
  They remember your camera (14 bodies from APS-C to medium format).
- **Library.** 867 searchable topics across genres, techniques, light, gear, editing, film,
  video, business and famous photographers, plus the original home-studio guides to lighting
  setups, poses, backdrops and gear.

Plans and diagrams are stored in `localStorage` in your browser; nothing is sent anywhere. Back
them up from the planner or the diagram page.

## Run it

Needs Node.js 22.

```bash
npm ci
npm run dev        # http://localhost:3000
```

| Command                       | What it does                                                  |
| ----------------------------- | ------------------------------------------------------------- |
| `npm run dev`                 | Development server                                            |
| `npm test`                    | Unit tests for the photo maths, planner and diagrams (Vitest) |
| `npm run typecheck`           | TypeScript, no emit                                           |
| `npm run lint`                | ESLint with the Next.js rules                                 |
| `npm run build` / `npm start` | Production build (about 890 static pages) and server          |

## How it's built

Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

```
src/
  lib/photo/        exposure, optics (depth of field, angle of view, star rules, falloff),
                    sun (sunrise equation, golden/blue hour), flash, print, time-lapse, cameras
  lib/planner.ts    shoot plans as plain data: create, edit, duplicate, import/export
  lib/diagram.ts    diagram model, presets, auto-aim, light report, import/export
  lib/store.ts      localStorage state via useSyncExternalStore (no hydration mismatches)
  lib/library.ts    reads src/content/library.json at build time
  content/          the library: 867 topics as structured sections and Markdown
  data/             curated studio guides: lighting setups, poses, backdrops, gear, shot lists
  components/       tools, planner, diagram editor and SVG renderer, shared UI
  app/              routes: /planner, /diagram, /tools/*, /learn, /learn/[slug], /studio/*
```

The calculators are pure functions with tests against published reference values. Depth of field
matches standard tables (50 mm, f/8, 3 m on full frame: 2.34 to 4.19 m), and sun times match
published sunrise and sunset for London, New York and Sydney to within two minutes. Times are
shown in the chosen place's time zone.

### The library

The app used to be about a thousand hand-written page components, many of them near-duplicates
(`hdr-guide`, `hdr-photo`, `hdr-photography`, `hdr-techniques`). They were migrated once into
`src/content/library.json`: each page's headings, text and data tables became structured
sections, duplicates were merged, and placeholder mini-apps (sample clients, invoices, timers)
were dropped, since the planner replaces them. Long-form Markdown notes, including a set of
photography technique notes, are attached to their topics. One template,
`app/learn/[slug]/page.tsx`, renders every topic.

## License

MIT, see [LICENSE](LICENSE).

## Limits

- Sun times use the sunrise equation, which is accurate to about a minute away from the poles.
  Near the poles they can drift further, and midnight sun and polar night are reported as such.
- The light report assumes lights of similar output and modifiers; treat its ratios as a
  starting point and confirm with a meter or a test shot.
- Data lives in one browser. Clearing site data deletes it, so use the backup buttons.
