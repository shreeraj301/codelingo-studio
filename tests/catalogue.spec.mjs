import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { readFileSync } from "node:fs";
import path from "node:path";
const offline = pathToFileURL(path.resolve("CodeLingo-Studio-4.3.1.html")).href;
const button = (page, name) => page.getByRole("button", { name, exact: true });
test.beforeEach(async ({ page }) => {
  page.setDefaultTimeout(5500);
  await page.addInitScript(() => {
    if (self === top && !localStorage.getItem("codelingo.studio.4"))
      localStorage.setItem(
        "codelingo.studio.4",
        JSON.stringify({ version: 4, last: "catalogue-learn", records: {} }),
      );
  });
});
const studio = (page) => page.locator(".rail43 [aria-label=Studio]").click();
const solution =
  "function select(rows, type) { return type === 'All' ? rows : rows.filter(row => row.type === type) }";
const combined =
  "function select(rows, type, q) { return rows.filter(row => (type === 'All' || row.type === type) && row.name.toLowerCase().includes(q.trim().toLowerCase())) }";
async function edit(page, text) {
  await page.getByLabel("Edit code").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(text);
}
async function solve(page, text) {
  await edit(page, text);
  await button(page, "Check answer").click();
  await expect(page.locator(".cat-feedback")).toContainText(/Correct|Solved/);
}
test("offline solution, Trace and draft persistence", async ({ page }) => {
  await page.goto(offline);
  await studio(page);
  await expect(page.locator(".cat-summary")).toContainText("6 displayed");
  await solve(page, solution);
  await button(page, "Trace").click();
  await button(page, "Trace House on a Hill").click();
  await expect(page.locator(".cat-output")).toContainText("projects[3]");
  await expect(page.locator(".cat-output")).toContainText("Kept");
  await page.reload();
  await studio(page);
  await expect(page.locator(".cat-summary")).toContainText("2 displayed");
});
test("practice and debug grade combined filters, remix saves a copy", async ({
  page,
}) => {
  await page.goto("/");
  await studio(page);
  await solve(page, solution);
  await button(page, "Try practice").click();
  await solve(page, combined);
  await button(page, "Debug filter").click();
  await button(page, "Check answer").click();
  await expect(page.locator(".cat-feedback")).toContainText("failed");
  await solve(page, combined);
  await page.locator(".cat-check").click();
  await button(page, "Save copy").click();
  await page.getByLabel("Copy name").fill("Filtered work");
  await page
    .locator(".side43")
    .getByRole("button", { name: "Save copy" })
    .click();
  await page.reload();
  await studio(page);
  await button(page, "Saved").click();
  await expect(page.locator(".page43")).toContainText("Filtered work");
});
test("runner handles syntax errors, runaway loops and isolated globals", async ({
  page,
}) => {
  await page.goto(offline);
  await studio(page);
  for (const code of [
    "function select(",
    "function select(){while(true){}}",
    "function select(){return localStorage.getItem('progress')}",
  ]) {
    await edit(page, code);
    await expect(page.locator(".cat-summary")).toContainText("Preview paused");
    await edit(page, solution);
    await expect(page.locator(".cat-summary")).toContainText("2 displayed");
  }
});
test("production policy permits the worker and the interactive React example", async ({
  page,
}) => {
  const rules = JSON.parse(readFileSync("vercel.json")).headers[0].headers;
  await page.route("https://studio.test/**", (route) => {
    const file = path.join(
      "dist",
      new URL(route.request().url()).pathname.slice(1) || "index.html",
    );
    return route.fulfill({
      path: file,
      headers: Object.fromEntries(rules.map((h) => [h.key, h.value])),
    });
  });
  await page.goto("https://studio.test/");
  await studio(page);
  await solve(page, solution);
  await button(page, "React").click();
  await page.getByLabel("React search").fill("house");
  await expect(page.locator(".side43 output")).toHaveText("2 found");
});
test("mobile catalogue fits and switches panes", async ({ page }) => {
  await page.goto(offline);
  await studio(page);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    await expect(page.locator(".cat")).toBeVisible();
    if (await page.locator(".cat-mobile").isVisible()) {
      for (const name of ["Preview", "Results", "Code"]) {
        await button(page, name).click();
        await expect(button(page, name)).toHaveAttribute(
          "aria-pressed",
          "true",
        );
      }
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});
test("hint credit persists and a review has its own draft", async ({
  page,
}) => {
  await page.goto(offline);
  await studio(page);
  await button(page, "Hint").click();
  await page.keyboard.press("Escape");
  await page.reload();
  await studio(page);
  await solve(page, solution);
  await expect(page.locator(".cat-feedback")).toContainText("Solved with help");
  await page.locator('.rail43 [aria-label="Review"]').click();
  await page.locator(".row43 button").first().click();
  await expect(page.locator(".headline")).toContainText("Review");
  await expect(page.getByLabel("Edit code")).toContainText("return true");
  await solve(page, solution);
  await expect(page.locator(".cat-feedback")).toContainText("Correct");
});
