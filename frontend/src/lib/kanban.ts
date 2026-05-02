export type Card = {
    id: string;
    title: string;
    details: string
}

export type Column = {
    id: string;
    name: string;
    cards: Card[]
}

export function addCard(columns: Column[], columnId: string, newCard: Card): Column[] {
    return columns.map((column) =>
        column.id === columnId
          ? { ...column, cards: [...column.cards, newCard] }
          : column
      )
}

export function deleteCard(columns: Column[], columnId: string, cardId: string): Column[] {
    return columns.map((column) =>
        column.id === columnId
          ? { ...column, cards: column.cards.filter((card) => card.id !== cardId) }
          : column
      )
}

export function renameColumn(columns: Column[], columnId: string, newName: string): Column[] {
    return columns.map((column) =>
        column.id === columnId ? { ...column, name: newName } : column
      )
}

export function moveCard(
    columns: Column[],
    sourceColumnId: string,
    targetColumnId: string,
    cardId: string
): Column[] {
    if (sourceColumnId === targetColumnId) return columns;

    const sourceColumn = columns.find((column) => column.id === sourceColumnId);
    if (!sourceColumn) return columns;

    const movedCard = sourceColumn.cards.find((card) => card.id === cardId);
    if (!movedCard) return columns;

    return columns.map((column) => {
        if(column.id === sourceColumnId) {
            return {
                ...column,
                cards: column.cards.filter((card) => card.id !== cardId)
            }
        }

        if (column.id === targetColumnId) {
            return {
                ...column,
                cards: [...column.cards, movedCard]
            }
        }
        return column;
    })
}