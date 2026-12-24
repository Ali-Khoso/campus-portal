# Campus Portal — Saint Johns, Jacobabad

> **Concept design — not the official site.** A personal portfolio project. It is
> not affiliated with Saint Johns Group of Grammar Schools & Colleges, Jacobabad,
> and does not represent the school. Content is illustrative and all imagery is
> drawn (SVG), not photographic.

A public school **website** plus a role-based **student / teacher / admin portal**
(attendance, results, notifications) — designed to Apple's **Human Interface
Guidelines** and built as a single-page app in **vanilla JavaScript**, no
framework and no build step.

**Live demo:** https://alikhoso81.github.io/campus-portal/

---

## Highlights

- **Hash-routed SPA** — seven public pages plus the portal, with working
  back/forward navigation and shareable deep links (`#/about`, `#/portal/admin`).
- **Apple design language** — Liquid Glass materials on the navigation and portal
  layers, the San Francisco Dynamic Type scale, iOS semantic colour, and
  spring-timed motion. Reserved glass for the nav/app layer, never the content layer.
- **Three portal roles**, each with its own dashboard:
  - **Student** — attendance ring, term results with grade bars, notifications
    (mark-as-read), timetable, fee status
  - **Teacher** — class roster, tap-to-mark attendance, live class summary
  - **Admin** — school KPIs, publish a notification (appears in the student and
    teacher lists), attendance by section, admission enquiries
- **State persists** in the browser (`localStorage`) — attendance you mark and
  notifications you publish survive a reload.
- **Light / dark / system theming**, `prefers-reduced-motion` support,
  keyboard-accessible, responsive to mobile.
- **Zero dependencies.** One HTML file, one `<style>`, one `<script>`. Google
  Fonts is the only external request; everything else works offline after first load.

---

## Project structure

```
campus-portal/
├── index.html            The whole site + portal (self-contained)
├── design-system/         "Cupertino Kit" — the Apple design language as reusable
│   ├── tokens/            tokens for a future React Native + Tauri build
│   │   ├── colors.ts      (iOS semantic + system palette, light & dark)
│   │   ├── typography.ts  (Dynamic Type text styles, SF font stacks)
│   │   ├── layout.ts      (4pt grid, continuous-corner radii, hit targets)
│   │   ├── materials.ts   (Liquid Glass — blur specs for native & web)
│   │   └── motion.ts      (spring presets, reduce-motion fallback)
│   ├── components/        React Native / RN-for-Web components (source only)
│   └── README.md
└── docs/
    └── react-native-tauri-architecture.pdf   Background research: how a
                                              React Native + Tauri stack fits together
```

`index.html` is the deployable artifact. `design-system/` holds the same design
decisions as typed tokens and React Native components — **source only, not yet
compiled** (a Node toolchain is needed to build and run those).

---

## Download the project

**Clone it with Git:**

```bash
git clone https://github.com/Ali-Khoso/campus-portal.git
cd campus-portal
```

**Or download it without Git:** click the green **Code** button at the top of this page, choose **Download ZIP**, extract it and open the `campus-portal-main` folder.

## Run locally

It is a static file — no server required.

```bash
# just open it
open index.html          # macOS
start index.html         # Windows

# …or serve it (any static server)
python -m http.server 8000
```

---

## Deploy (GitHub Pages)

1. Push to `main`.
2. **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.
3. Live within a minute at `https://alikhoso81.github.io/campus-portal/`.

---

## Roadmap

- Port `index.html` into React components, reusing `design-system/` tokens
- Wrap the web build with **Tauri** for a desktop app (see `docs/`)
- Real backend for the portal (auth, a small CMS the school can update)

## License

[MIT](LICENSE)
