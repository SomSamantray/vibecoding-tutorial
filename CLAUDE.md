# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands must be run from inside `airbnb-clone/`:

```bash
npm start          # Dev server → http://localhost:3000
npm run build      # Production build (output: build/)
npm test           # Run tests (React Testing Library)
```

**Firebase deploy:**
```bash
npm run build
firebase deploy
```

> **Node 22 compatibility:** `react-scripts@5` requires `ajv@8`. If you see `Cannot find module 'ajv/dist/compile/codegen'`, run `npm install ajv@8 --legacy-peer-deps`.

## Architecture

This is a **static frontend-only** React 17 app. There is no backend, no API, and no state management library. All listing data is hardcoded directly in component JSX.

### Routing (`App.js`)
Two routes using React Router v5 (`BrowserRouter` + `Switch`):
- `/` → `<Home>` (banner + listing cards)
- `/search` → `<SearchPage>` (filter bar + search results list)

`<Header>` and `<Footer>` render on every route.

### Data Flow
- All card/listing data is **hardcoded as props** at the call site (in `Home.js` and `SearchPage.js`). There is no data fetching, no context, no Redux.
- The only runtime state is:
  - `Banner.js`: `showSearch` (bool) — toggles the `<Search>` date picker overlay
  - `Search.js`: `startDate`, `endDate`, `numGuests` — controlled inputs for the date range picker
- Navigation from Banner → SearchPage uses `useHistory().push("/search")`.

### Component Responsibilities
- **`Banner`** — Hero section with background image, calls `<Search>` inline when toggled
- **`Search`** — Floating date picker (`react-date-range`) with guest count input; positioned absolute over the banner
- **`Home`** — Composes `<Banner>` + two rows of `<Card>` components (category cards + listing cards)
- **`Card`** — Reusable display card; renders image, title, description, and optional price
- **`SearchPage`** — Static list of 7 `<SearchResult>` components with hardcoded London listings
- **`SearchResult`** — Horizontal card with image, location, title, description, star rating, and price

### Styling
- Per-component CSS files (e.g., `Header.css`, `Card.css`) co-located with components — no CSS modules, no Tailwind, no CSS-in-JS
- Naming convention: BEM-style (`header__center`, `searchResult__infoTop`)
- Primary brand color: `#ff7779` (coral)
- Material-UI v4 (`@material-ui/core`, `@material-ui/icons`) used only for `Button`, `Avatar`, and icon components

## Planned Redesign

A futuristic **Warm Dusk Gradient** visual overhaul with GSAP + Three.js animations is planned. See `SPECS.md` in this directory for the full design system, animation breakdown, and implementation order before making visual or animation changes.
