"use client";

import type {Column} from "../lib/kanban";
import {KanbanCard} from "./KanbanCard";
import {useDroppable} from "@dnd-kit/core";
import {SortableContext, verticalListSortingStrategy} from "@dnd-kit/sortable"

type KanbanColumnProps = {
    column: Column;
    onAddCard: (columnId: string) => void;
    onDeleteCard: (columnId: string, cardId: string) => void;
    onRenameColumn: (columnId: string, newName: string) => void;
};

export function KanbanColumn({
    column,
    onAddCard,
    onDeleteCard,
    onRenameColumn
}: KanbanColumnProps) {

  const {setNodeRef, isOver} = useDroppable({
    id: column.id
  })

    return (
        <div 
          className="kanban-column"
          data-over={isOver ? "true" : "false"}
          data-testid={`column-${column.id}`}
          ref = {setNodeRef}
          >
            <input
                data-testid={`column-name-input-${column.id}`}
                value={column.name}
                onChange={(e) => onRenameColumn(column.id, e.target.value)}
                className="kanban-column__title"
                aria-label="Column name"
            />

            <button
                type="button"
                className="kanban-column__add"
                data-testid={`add-card-button-${column.id}`}
                onClick={() => onAddCard(column.id)}
            >
              + Add card
            </button>

          <SortableContext

            items={column.cards.map((card) => card.id)}
            strategy={verticalListSortingStrategy}
          >
            {column.cards.map((card) => (
              <KanbanCard
                key={card.id}
                card={card}
                columnId={column.id}
                onDelete={() => onDeleteCard(column.id, card.id)}
              />
            ))}
          </SortableContext>
          </div>
    )
}