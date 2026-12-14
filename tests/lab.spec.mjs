import { test, expect } from "@playwright/test";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";

test("hosted React preview and TypeScript grading work with deployment headers", async ({
  page,
}) => {
  const { headers } = JSON.parse(readFileSync("vercel.json"));
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await page.route("https://studio.test/**", (route) => {
    const name =
      new URL(route.request().url()).pathname.slice(1) || "index.html";
    const file = path.join("dist", name);
    if (!existsSync(file)) return route.abort();
    const rule = headers[name === "runner.html" ? 1 : 0];
    return route.fulfill({
      path: file,
      headers: Object.fromEntries(
        rule.headers.map(({ key, value }) => [key, value]),
      ),
    });
  });
  await page.addInitScript(() => {
    if (self === top) window.__qa = {};
  });
  await page.goto("https://studio.test/");
  await page.evaluate(() =>
    window.__qa.go(
      window.course.list.find((a) => a.title === "Metrics dashboard"),
    ),
  );
  const frame = page.frameLocator(".lab-window iframe");
  await expect(frame.locator("body")).toContainText("1,428", {
    timeout: 10000,
  });
  await page.evaluate(() => {
    const lesson = window.course.list.find((a) => a.tsx && !a.lab && a.goal);
    window.__qa.go(
      lesson,
      false,
      JSON.stringify({ ...lesson.extra, [lesson.entry]: lesson.goal }),
    );
  });
  await page.locator(".cat-check").click();
  await expect(page.locator(".cat-feedback")).toContainText("checks passed", {
    timeout: 15000,
  });
  expect(errors).toEqual([]);
});

test("new files and replacement drafts stay separate from the templates", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (self === top) window.__qa = {};
  });
  await page.goto("/");
  await page.evaluate(() =>
    window.__qa.go(window.course.list.find((a) => a.title === "Invitation")),
  );
  const code = page.locator(".cm-content").first();
  await code.fill("<button>Keep this</button>");
  const newFile = async (kind) => {
    await page.locator('.rail43 [aria-label="Projects"]').click();
    await page
      .getByRole("button", { name: "New project", exact: true })
      .click();
    await page
      .locator(".side43")
      .getByRole("button", { name: kind, exact: true })
      .click();
    await expect(page.locator(".headline h1")).toHaveText("Untitled " + kind);
    if (kind === "HTML" || kind === "CSS") await expect(code).not.toBeEmpty();
    else
      await expect(
        page.frameLocator(".lab-window iframe").locator("body"),
      ).toContainText("Hello", { timeout: 12000 });
  };
  for (const kind of ["HTML", "CSS", "JavaScript", "React", "TypeScript"])
    await newFile(kind);
  await newFile("HTML");
  await code.fill("<button>First draft</button>");
  await newFile("HTML");
  await page.reload();
  await page.locator('.rail43 [aria-label="Studio"]').click();
  await expect(page.locator(".headline h1")).toHaveText("Untitled HTML");
  await expect(code).toHaveText("<h1>Hello</h1>");
  const data = await page.evaluate(() =>
    JSON.parse(localStorage.getItem(window.course.key)),
  );
  expect(data.drafts["lab-invite"]).toContain("Keep this");
  expect(data.saved.some((v) => v.code.includes("First draft"))).toBe(true);
});
