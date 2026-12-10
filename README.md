<div align="center">
  <img src="./public/favicon.svg" alt="Blendy logo" width="72" height="72" />
  <h1>Blendy — Real Fruit Smoothies</h1>
  <p>
    Full-viewport interactive product slider hero for <strong>Blendy</strong>, featuring measured panel-wipe transitions with multi-layer parallax, canvas-measured responsive typography, and independent floating fruit motion across four flavours.
  </p>

  <p>
    <a href="https://miito456.github.io/berrys/">
      <img src="https://img.shields.io/badge/Live_Demo-miito456.github.io%2Fberrys-C2B0DC?style=for-the-badge&logo=githubpages&logoColor=0B111A" alt="Live Demo" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=0B111A" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Vitest-2-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest" />
  </p>
</div>

<p align="center">
  <a href="https://miito456.github.io/berrys/">
    <img src="./docs/screenshots/berry-desktop.png" alt="Blendy Berry — Desktop View" width="100%" />
  </a>
</p>

---

## Screenshots

### Flavour Gallery (Desktop `1440 × 900`)

| Berry (`#C2B0DC`) | Kiwi (`#B4D58A`) |
| :---: | :---: |
| ![Blendy Berry](./docs/screenshots/berry-desktop.png) | ![Blendy Kiwi](./docs/screenshots/kiwi-desktop.png) |

| Banana (`#F3DA8A`) | Strawberry (`#F2AFC0`) |
| :---: | :---: |
| ![Blendy Banana](./docs/screenshots/banana-desktop.png) | ![Blendy Strawberry](./docs/screenshots/strawberry-desktop.png) |

### Mobile View (`390 × 844`)

<p align="center">
  <img src="./docs/screenshots/mobile-view.png" alt="Blendy — Mobile View" width="320" />
</p>

---

## Key Features

- **Full-viewport 4-flavour slider** (`Berry`, `Kiwi`, `Banana`, `Strawberry`) built on a scalable `1440 × 900` design frame (`--u`) with viewport-pinned UI controls (`--n`).
- **970 ms panel-wipe transition with parallax:** `clip-path` sweep interpolated through a 16-point smoothstep curve, outgoing slide drift, and staggered incoming parallax across all 5 depth layers (`word`, `shadow`, `bottle`, `fruit`, `corner`).
- **Opening reveal & continuous idle motion:** staggered Web Animations API intro triggered after `document.fonts.ready` plus randomized floating/rotating animations on every fruit piece.
- **Canvas-measured responsive typography:** real ink-width measurement (`actualBoundingBoxLeft + actualBoundingBoxRight`) to dynamically scale word size, tighten tracking on long flavour names, and lock every word to the same cap line on both desktop and mobile.
- **CSS sprite-sheet rendering:** mathematical cropping from four `2048 × 2048` WebP cut-out sheets (zero sliced image files) paired with self-hosted `WOFF2` fonts (`Poppins 500/600/700` and `Baloo 2 800`).
- **Full navigation controls:** flavour tabs with a gliding underline indicator, arrow buttons, keyboard (`ArrowLeft` / `ArrowRight`), horizontal touch/pointer swipe (`> 45 px`), and `2.6 s` autoplay with a `6 s` interaction pause.

---

## Project Structure

```text
├── index.html
├── public/
│   └── favicon.svg                 # Vector "B" tab favicon
├── docs/
│   └── screenshots/                # Desktop and mobile preview captures
└── src/
    ├── main.tsx                    # React entry point
    ├── App.tsx                     # Top-level Blendy hero component
    ├── assets/fonts/               # Self-hosted WOFF2 fonts (Poppins & Baloo 2)
    ├── data/
    │   └── flavours.ts             # Flavour configs, shadows, and sprite coordinates
    ├── components/
    │   ├── FlavourSlide.tsx        # Single slide with its 5 depth layers
    │   ├── FruitPiece.tsx          # Individual piece with mirror/blur and bob motion
    │   ├── HeaderNav.tsx           # Logo, tabs with animated underline, and account links
    │   └── BottomControls.tsx      # Prev/Next SVG arrows and SHOP NOW CTA
    ├── hooks/
    │   ├── useViewportLayout.ts    # Responsive scaling (--u, --fy) and resize/font sync
    │   ├── useSlideTransition.ts   # 970 ms rAF panel-wipe and parallax engine
    │   ├── useOpeningSequence.ts   # Staggered opening reveal and 3 s failsafe
    │   └── useSliderControls.ts    # Autoplay, keyboard arrows, and horizontal swipe
    ├── utils/
    │   ├── layout.ts               # Frame scaling, word layout, and sprite-crop math
    │   ├── layout.test.ts          # Unit tests for layout and sprite cropping
    │   ├── transition.ts           # Smoothstep coverage curve, easing, and swipe detection
    │   └── transition.test.ts      # Unit tests for transitions and gestures
    └── styles/
        ├── fonts.css
        ├── tokens.css
        ├── stage.css
        └── ui.css
```

---

## Getting Started

### Prerequisites
- **Node.js** 18 or higher
- **npm** 9 or higher

### Run Locally

```bash
git clone https://github.com/Miito456/berrys.git
cd berrys
npm install
npm run dev
```

Open `http://127.0.0.1:5173/` in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Type-check and build the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run unit tests with Vitest |
| `npm run typecheck` | Run strict TypeScript type-checking without emitting files |

---

## Testing

Core math utilities—viewport scaling, dynamic typography, sprite cropping, the 16-point transition curve, and swipe detection—are covered by **Vitest** unit tests:

```bash
npm test
```
