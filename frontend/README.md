# Kanban frontend

Next.js (App Router) client UI for the Kanban MVP: Tailwind CSS v4, `@dnd-kit` for drag and drop, Vitest for unit tests, Playwright for end-to-end tests.

## Setup

```bash
npm install
```

For Playwright, install browsers once (if you have not already):

```bash
npx playwright install
```

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server at [http://localhost:3000](http://localhost:3000) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (unit tests) |
| `npm run test:watch` | Vitest watch mode |
| `npm run test:e2e` | Playwright (starts dev server via config when needed) |
| `npm run test:e2e:ui` | Playwright UI mode |

## Layout

- `app/` — App Router entry, global styles, root layout.
- `src/components/` — `KanbanBoard`, columns, cards, modal flow.
- `src/lib/` — domain types and seed data (`seedData`).
- `tests/unit/` — Vitest tests.
- `tests/e2e/` — Playwright specs.

Requirements and palette are aligned with **`../AGENTS.md`**.
