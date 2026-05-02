"use client";

import { useState, useSyncExternalStore } from "react";
import { DndContext, closestCorners, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { seedColumns } from "../lib/seedData";
import type { Column } from "../lib/kanban";
import { KanbanColumn } from "./KanbanColumn";

export function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(seedColumns);
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null);
  const [titleInput, setTitleInput] = useState("");
  const [detailsInput, setDetailsInput] = useState("");

  const handleOpenAddCardModal = (columnId: string) => {
    setActiveColumnId(columnId);
    setTitleInput("");
    setDetailsInput("");
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setActiveColumnId(null);
    setTitleInput("");
    setDetailsInput("");
  };

  const handleAddCard = () => {
    if (!activeColumnId) return;

    const trimmedTitle = titleInput.trim();
    if (!trimmedTitle) return;

    const newCard = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      details: detailsInput.trim(),
    };

    setColumns((prev) =>
      prev.map((column) =>
        column.id === activeColumnId
          ? { ...column, cards: [...column.cards, newCard] }
          : column
      )
    );
    handleCloseModal();
  };

  const handleDeleteCard = (columnId: string, cardId: string) => {
    setColumns((prev) =>
      prev.map((column) =>
        column.id === columnId
          ? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
          : column
      )
    );
  };

  const handleRenameColumn = (columnId: string, newName: string) => {
    setColumns((prev) =>
      prev.map((column) =>
        column.id === columnId ? { ...column, name: newName } : column
      )
    );
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    const sourceColumnId = active.data.current?.sourceColumnId as
      | string 
      | undefined;
    const cardId = active.data.current?.cardId as string | undefined;

    if (!sourceColumnId || !cardId) return;
    if (activeId === overId) return;

    setColumns((prev) => {
      const sourceColumn = prev.find((column) => column.id === sourceColumnId);
      if (!sourceColumn) return prev;

      const activeIndex = sourceColumn.cards.findIndex((column) => column.id === activeId);
      if (activeIndex < 0) return prev;

      const movedCard = sourceColumn.cards[activeIndex];

      const targetColumnId =
        prev.find((column) => column.id === overId)?.id ??
        prev.find((column) => 
          column.cards.some((card) => card.id === overId)
        )?.id;

      if (!targetColumnId) return prev;

      if (sourceColumnId === targetColumnId) {
        if (overId === targetColumnId) {
          const to = sourceColumn.cards.length - 1;
          if (activeIndex === to) return prev;
          return prev.map((column) => 
            column.id === targetColumnId
            ? { ...column, cards: arrayMove(column.cards, activeIndex, to)}
            : column
          )
        }

        const overIndex = sourceColumn.cards.findIndex((card) => card.id === overId);
        if (overIndex < 0) return prev;
        if (activeIndex === overIndex) return prev;

        return prev.map((column) => 
          column.id === targetColumnId
            ? {
              ...column,
              cards: arrayMove(column.cards, activeIndex, overIndex)
            }
            : column
        )
      }

      const withoutMoved = prev.map((column) => ({
        ...column,
        cards: column.cards.filter((card) => card.id !== activeId)
      }))

      const destinationColumn = withoutMoved.find((column) => column.id === targetColumnId);
      if (!destinationColumn) return prev;

      let insertIndex: number;
      if (overId === targetColumnId) {
        insertIndex = destinationColumn.cards.length;
      } else {
        const i = destinationColumn.cards.findIndex((card) => card.id === overId);
        insertIndex = i >= 0 ? i : destinationColumn.cards.length;
      }

      const nextCards = [...destinationColumn.cards];
      nextCards.splice(insertIndex, 0, movedCard);

      return withoutMoved.map((column) => 
        column.id === targetColumnId
        ? { ...column, cards: nextCards }
        : column
      )
    });
  };

  const boardContent = (
    <>
      <div className="kanban-board">
        {columns.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            onAddCard={handleOpenAddCardModal}
            onDeleteCard={handleDeleteCard}
            onRenameColumn={handleRenameColumn}
          />
        ))}
      </div>

      {isModalOpen && (
        <div
          className="kanban-modal-backdrop"
          onClick={handleCloseModal}
          role="presentation"
        >
          <div
            className="kanban-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="kanban-add-card-title"
          >
            <h3 id="kanban-add-card-title" className="kanban-modal__title">Add card</h3>
            <span className="kanban-modal__title-accent" aria-hidden />
            <label className="kanban-modal__label">
              Title
              <input
                data-testid="title-input"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
                placeholder="Card title"
              />
            </label>

            <label className="kanban-modal__label">
              Details
              <textarea
                data-testid="details-input"
                value={detailsInput}
                onChange={(e) => setDetailsInput(e.target.value)}
                placeholder="Card details"
                rows={4}
              />
            </label>

            <div className="kanban-modal__actions">
              <button type="button" className="kanban-modal__btn kanban-modal__btn--ghost" data-testid="cancel-card-button" onClick={handleCloseModal}>
                Cancel
              </button>
              <button type="button" className="kanban-modal__btn kanban-modal__btn--primary" data-testid="save-card-button" onClick={handleAddCard} disabled={!titleInput.trim()}>
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );

  if (!isMounted) return boardContent;

  return <DndContext collisionDetection={closestCorners} onDragEnd={handleDragEnd}>{boardContent}</DndContext>;
}