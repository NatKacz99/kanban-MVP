import {test, expect} from "@playwright/test";

test("add and delete card flow", async({page}) => {
    await page.goto("/");

    await page.getByTestId("add-card-button-todo").click();
    await page.getByTestId("title-input").fill("E2E Task");
    await page.getByTestId("details-input").fill("E2E Task Details");
    await page.getByTestId("save-card-button").click();

    const card = page.locator('[data-testid^="card-"]', { hasText: "E2E Task" });
    await expect(card).toBeVisible();
    await card.locator("button").filter({hasText: /^Delete$/}).click();
    await expect(card).not.toBeVisible();
})

test("reorder cards within Todo column", async ({page}) => {
    await page.goto("/");

    const todo = page.getByTestId('column-todo');
    const cardList = todo.locator('[data-testid^="card-"]');

    await expect(cardList.nth(0)).toHaveAttribute("data-testid", "card-card1");
    await expect(cardList.nth(1)).toHaveAttribute("data-testid", "card-card2");

    await page.getByTestId("card-card2").dragTo(page.getByTestId("card-card1"));

    await expect(cardList.nth(0)).toHaveAttribute("data-testid", "card-card2");
    await expect(cardList.nth(1)).toHaveAttribute("data-testid", "card-card1");
})

test("move card from In progess to Todo", async ({page}) => {
    await page.goto("/");

    await page.getByTestId("card-card3").dragTo(page.getByTestId("column-todo"), {
        targetPosition: {x: 40, y: 120}
    })

    const todo = page.getByTestId('column-todo');
    await expect(todo.getByTestId("card-card3")).toBeVisible();

    const inProgress = page.getByTestId("column-in-progress");
    await expect(inProgress.getByTestId("card-card3")).not.toBeVisible();
});