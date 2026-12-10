<div align="center">
  <img src="./public/favicon.svg" alt="Blendy logo" width="72" height="72" />
  <h1>Blendy — Real Fruit Smoothies</h1>
  <p>
    Hero interactivo a pantalla completa para la marca de smoothies <strong>Blendy</strong>, con transiciones de barrido con paralaje multicapa, tipografía responsiva calculada dinámicamente y flotación independiente de frutas en 4 sabores.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=0B111A" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.7" />
    <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/Vitest-2-6E9F18?style=flat-square&logo=vitest&logoColor=white" alt="Vitest" />
  </p>
</div>

<p align="center">
  <img src="./docs/screenshots/berry-desktop.png" alt="Blendy Berry — Vista Desktop" width="100%" />
</p>

---

## Capturas de pantalla

### Galería de sabores (Desktop `1440 × 900`)

| Berry (`#C2B0DC`) | Kiwi (`#B4D58A`) |
| :---: | :---: |
| ![Blendy Berry](./docs/screenshots/berry-desktop.png) | ![Blendy Kiwi](./docs/screenshots/kiwi-desktop.png) |

| Banana (`#F3DA8A`) | Strawberry (`#F2AFC0`) |
| :---: | :---: |
| ![Blendy Banana](./docs/screenshots/banana-desktop.png) | ![Blendy Strawberry](./docs/screenshots/strawberry-desktop.png) |

### Vista móvil (`390 × 844`)

<p align="center">
  <img src="./docs/screenshots/mobile-view.png" alt="Blendy — Vista Móvil" width="320" />
</p>

---

## Características principales

- **Slider full-viewport de 4 sabores** (`Berry`, `Kiwi`, `Banana`, `Strawberry`) sobre un marco de diseño escalable de `1440 × 900` (`--u`) y controles fijos en bordes (`--n`).
- **Barrido de panel de 970 ms con paralaje:** recorte con `clip-path` interpolado con una curva *smoothstep* de 16 puntos, deriva del slide saliente y entrada escalonada de las 5 capas (`word`, `shadow`, `bottle`, `fruit`, `corner`).
- **Secuencia de apertura y flotación continua:** animación inicial escalonada con Web Animations API tras `document.fonts.ready` y movimiento independiente por pieza de fruta.
- **Tipografía dinámica en Canvas:** medición real de ancho de tinta (`actualBoundingBoxLeft + actualBoundingBoxRight`) para ajustar tamaño, *tracking* y alineación vertical en la misma línea de mayúsculas tanto en escritorio como en móvil.
- **Sprites CSS optimizados:** recorte matemático de hojas `2048 × 2048` en formato WebP (sin fragmentar archivos) y fuentes locales `WOFF2` (`Poppins 500/600/700` y `Baloo 2 800`).
- **Navegación completa:** pestañas con subrayado animado, flechas laterales, teclado (`ArrowLeft` / `ArrowRight`), gestos *swipe* horizontales y *autoplay* cada `2.6 s` con pausa de `6 s` tras cualquier interacción.

---

## Estructura del proyecto

```text
├── index.html
├── public/
│   └── favicon.svg                 # Favicon vectorial del emblema "B"
├── docs/
│   └── screenshots/                # Capturas de escritorio y móvil
└── src/
    ├── main.tsx                    # Punto de entrada React
    ├── App.tsx                     # Orquestador principal del hero
    ├── assets/fonts/               # Fuentes WOFF2 autoalojadas (Poppins y Baloo 2)
    ├── data/
    │   └── flavours.ts             # Configuración de sabores, sombras y coordenadas de sprites
    ├── components/
    │   ├── FlavourSlide.tsx        # Slide con sus 5 capas de profundidad
    │   ├── FruitPiece.tsx          # Pieza individual con espejo/desenfoque y flotación
    │   ├── HeaderNav.tsx           # Logo, pestañas con indicador deslizante y enlaces
    │   └── BottomControls.tsx      # Flechas prev/next y botón SHOP NOW
    ├── hooks/
    │   ├── useViewportLayout.ts    # Escala responsiva (--u, --fy) y recálculo al redimensionar
    │   ├── useSlideTransition.ts   # Motor de transición rAF de 970 ms
    │   ├── useOpeningSequence.ts   # Secuencia de entrada y failsafe de 3 s
    │   └── useSliderControls.ts    # Autoplay, teclado y swipe táctil
    ├── utils/
    │   ├── layout.ts               # Cálculos de escala, tipografía y recorte de sprites
    │   ├── layout.test.ts          # Tests unitarios de layout y sprites
    │   ├── transition.ts           # Curva de cobertura, easing y paralaje
    │   └── transition.test.ts      # Tests unitarios de transiciones y gestos
    └── styles/
        ├── fonts.css
        ├── tokens.css
        ├── stage.css
        └── ui.css
```

---

## Instalación y uso

### Requisitos previos
- **Node.js** 18 o superior
- **npm** 9 o superior

### Ejecutar en local

```bash
git clone https://github.com/Miito456/berrys.git
cd berrys
npm install
npm run dev
```

Abre `http://127.0.0.1:5173/` en tu navegador.

### Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo con Vite y HMR |
| `npm run build` | Verifica TypeScript y genera el bundle de producción en `dist/` |
| `npm run preview` | Previsualiza localmente el build de producción |
| `npm test` | Ejecuta las pruebas unitarias con Vitest |
| `npm run typecheck` | Valida tipos estrictos de TypeScript sin emitir archivos |

---

## Pruebas

Las utilidades críticas de escalado, tipografía dinámica, recorte de sprites, curva de transición y detección de *swipe* están cubiertas con pruebas unitarias en **Vitest**:

```bash
npm test
```
