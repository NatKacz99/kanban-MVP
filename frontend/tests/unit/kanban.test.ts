import {describe, it, expect} from "vitest";
import {seedColumns} from "../../src/lib/seedData";
import {addCard, deleteCard, renameColumn, moveCard, type Card, type Column} from "../../src/lib/kanban";

function cloneColumns(columns: Column[]): Column[] {
    return structuredClone(columns);
}

describe("kanban domain logic", () => {
    it("adds card to selected column", () => {
        const initial = cloneColumns(seedColumns);
        const newCard: Card = {id: "new-1", title: "New Task", details: "Details"};

        const result = addCard(initial, "todo", newCard);

        const todo = result.find((column) => column.id === "todo");
        expect(todo?.cards.some((card) => card.id === "new-1")).toBe(true);

        const review = result.find((column) => column.id === "review");
        expect(review?.cards.some((card) => card.id === "new-1")).toBe(false);
    })

    it("deletes card from selected column", () => {
        const initial = cloneColumns(seedColumns);

        const result = deleteCard(initial, "todo", "card1");

        const todo = result.find((column) => column.id === "todo");
        expect(todo?.cards.some((card) => card.id === "card1")).toBe(false);
    })

    it("renames selected column", () => {
        const initial = cloneColumns(seedColumns);

        const result = renameColumn(initial, "todo", "Backlog");

        const todo = result.find((column) => column.id === "todo");
        expect(todo?.name).toBe("Backlog");
    })

    it("moves card between columns", () => {
        const initial = cloneColumns(seedColumns);

        const result = moveCard(initial, "todo", "done", "card2");

        const todo = result.find((column) => column.id === "todo");
        const done = result.find((column) => column.id === "done");

        expect(todo?.cards.some((card) => card.id === "card2")).toBe(false);
        expect(done?.cards.some((card) => card.id === "card2")).toBe(true);
    })
})