# Kanban board (MVP)

Single-board Kanban web app built with Next.js. The application lives under **`frontend/`**; agent and product expectations are summarized in **`AGENTS.md`** at the repo root.

## What it does

- One board with five columns (titles editable in the UI).
- Cards with a title and details; seeded sample data on first load.
- Drag and drop to reorder cards within a column or move them between columns.
- Add cards via a modal and delete a card from the card chrome.
- No persistence, accounts, filters, or archive beyond that scope.

## Run it

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Scripts for build, lint, unit tests, and Playwright tests are documented in **`frontend/README.md`**.
