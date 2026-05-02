"use client"

import {CSS} from "@dnd-kit/utilities";
import {useSortable} from "@dnd-kit/sortable"
import type {Card} from "../lib/kanban";

type KanbanCardProps = {
    card: Card;
    columnId: string;
    onDelete: () => void;
}

export function KanbanCard({card, columnId, onDelete}: KanbanCardProps) {
    const {
        attributes, 
        listeners, 
        setNodeRef, 
        transform, 
        transition,
        isDragging
    } = useSortable({
        id: card.id,
        data: {cardId: card.id, sourceColumnId: columnId},
    });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.55 : 1,
        cursor: isDragging ? "grabbing" : "grab",
    };

    return (
        <div
            className="kanban-card"
            data-testid={`card-${card.id}`}
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
        >
            <strong className="kanban-card__title">{card.title}</strong>
            <p className="kanban-card__details">{card.details}</p>
            <button
                type="button"
                className="kanban-card__delete"
                data-testid={`delete-card-button-${card.id}`}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={onDelete}
            >
                Delete
            </button>
        </div>
    );
}
