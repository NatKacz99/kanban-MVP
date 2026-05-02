import type {Column} from "./kanban";

export const seedColumns: Column[] = [
    {
      id: "todo",
      name: "Todo",
      cards: [
        {id: "card1", title: "Do navbar", details: "Simple responsive navbar"},
        {id: "card2", title: "Add logo", details: "The logo in the left top corner" }
      ]
    },
    {
      id: "in-progress",
      name: "In progress",
      cards: [
        {id: "card3", title: "Log form", details: "Email, password validation"}
      ]
    },
    {
      id: "review",
      name: "Review",
      cards: [
        { id: "card4", title: "Code review", details: "Check PR #12" },
      ],
    },
    {
      id: "done",
      name: "Done",
      cards: [{ id: "card5", title: "Setup prject", details: "Next.js + TS ready" }],
    },
    {
      id: "blocked",
      name: "Blocked",
      cards: [{ id: "card6", title: "Integration API", details: "No backend endpoint" }],
    },
  ]