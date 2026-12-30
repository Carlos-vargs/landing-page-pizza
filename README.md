# Don Pizzon — Pizzeria Landing Page

Responsive landing page for a pizzeria: hero, ingredients, pricing, party packages, online booking and a contact form.

## Screenshots

| Desktop (1440 px) | Mobile (390 px) |
| :---: | :---: |
| <img src="docs/screenshots/desktop.webp" alt="Desktop view" width="640"> | <img src="docs/screenshots/mobile.webp" alt="Mobile view" width="200"> |

<details>
<summary>Full page</summary>

| Desktop | Mobile |
| :---: | :---: |
| <img src="docs/screenshots/desktop-full.webp" alt="Full page on desktop" width="600"> | <img src="docs/screenshots/mobile-full.webp" alt="Full page on mobile" width="240"> |

</details>

## Features

- Hero with call-to-action buttons
- Ingredients and statistics sections
- Party package cards
- Scroll animations
- Contact form and social sharing

## Tech stack

React 19 · Vite 8 · Chakra UI 2 · Framer Motion 12 · AOS

## Project structure

```text
.
├── public/                # HTML template and manifest
└── src/
    ├── components/        # Page sections (Section1–7), cards, navigation
    │   ├── Stack.jsx           # Vertical stack with margin spacing
    │   └── useNearViewport.js  # Lazy loading for background images
    ├── resources/
    │   ├── icons/         # SVG icons
    │   └── images/        # Photos and logo (WebP)
    ├── styles/            # Animations
    ├── theme/             # Chakra UI theme (colors, fonts, breakpoints)
    └── App.jsx            # Providers and AOS setup
```

## Getting started

Requires Node.js 24 or newer (`.nvmrc` pins 26) and Yarn 1.

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build      # production build in build/
yarn preview    # serve the production build
yarn test       # Vitest smoke test
```

## Image loading

- Images are served as WebP, and oversized originals were resized.
- Off-screen images use native `loading="lazy"` with intrinsic dimensions to avoid layout shift.
- Off-screen background images load through the `useNearViewport` hook (`IntersectionObserver`).

Image data downloaded on first load, measured on a local production build without scrolling:

| Viewport | Before | After |
| --- | ---: | ---: |
| Desktop 1440×900 | 3,221 KB | 254 KB |
| Mobile 390×844 | 3,221 KB | 208 KB |

## Accessibility and SEO

Lighthouse scores 100 in Accessibility and 100 in SEO, on mobile and desktop, measured on a local production build.
