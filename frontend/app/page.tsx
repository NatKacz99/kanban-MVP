import { KanbanBoard } from "../src/components/KanbanBoard";

export default function Home() {
  return (
    <main className="kanban-page">
      <h1 className="kanban-page__title">Kanban</h1>
      <p className="kanban-page__subtitle">
        One board, five columns, drag cards where they belong.
      </p>
      <div className="kanban-page__accent-line" aria-hidden />
      <KanbanBoard />
    </main>
  );
}