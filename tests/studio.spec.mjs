import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import path from "node:path";
const errors = [];
test.beforeEach(async ({ page }) => {
  errors.length = 0;
  await page.addInitScript(() => {
    if (location.hostname === "studio.test") return;
    if (!localStorage.getItem("codelingo.studio.4"))
      localStorage.setItem(
        "codelingo.studio.4",
        JSON.stringify({ version: 4, records: {}, last: "read-action" }),
      );
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 200));
  });
});
test.afterEach(() => expect(errors).toEqual([]));
test("grade every activity in a real browser", async ({ page }) => {
  await page.goto("/");
  const result = await page.evaluate(async () => {
    const { list, get } = await import("/src/curriculum/index.ts");
    const { grade } = await import("/src/engine/index.js");
    return {
      failed: list
        .filter(
          (x) =>
            x.kind !== "JavaScript" &&
            !x.lab &&
            (grade(x, x.goal) || !grade(x, x.start)),
        )
        .map((x) => [x.id, grade(x, x.goal)]),
      alt: grade(get("read-unit"), "font-size:24px;"),
      count: list.filter((x) => x.kind !== "JavaScript" && !x.lab).length,
    };
  });
  expect(result).toEqual({ failed: [], alt: "", count: 116 });
});
test("solve, review, reload and preserve both drafts", async ({ page }) => {
  await page.goto("/");
  const editor = page.getByLabel("Edit code");
  await editor.fill("<button>Join workspace</button>");
  await page.locator("footer .primary").click();
  await expect(page.locator("footer.success")).toBeVisible();
  await page.reload();
  await expect(editor).toHaveValue("<button>Join workspace</button>");
  await page.locator('aside [aria-label="Review"]').click();
  await page.locator(".catalogList button").first().click();
  await editor.fill("<button>New review</button>");
  await page.reload();
  await expect(editor).toHaveValue("<button>New review</button>");
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("codelingo.studio.4")).drafts[
          "read-action"
        ],
    ),
  ).toBe("<button>Join workspace</button>");
  await page.locator(".manual button").first().click();
  await expect(page.locator(".figure")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);
});
test("offline export and layout", async ({ page, context }) => {
  await context.setOffline(true);
  await page.goto(
    pathToFileURL(path.resolve("CodeLingo-Studio-4.1.0.html")).href,
  );
  await expect(page.getByLabel("Edit code")).toBeVisible();
  for (const width of [1440, 1280, 1024, 820, 768, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
    await page.evaluate(() => document.fonts.ready);
    if (process.env.CAPTURE)
      await page.screenshot({
        path: "../Review-" + width + ".png",
        fullPage: true,
      });
    const over = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          "html,.workspace,.topbar,.frame,.actions,.bar,.manual,.source,.under,.headline,footer",
        ),
      ]
        .filter((el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2)
        .map((el) => el.className || el.tagName),
    );
    expect.soft(over, String(width)).toEqual([]);
  }
});

test("modes, keyboard search and theme persistence", async ({ page }) => {
  await page.goto("/");
  for (const mode of ["Practice", "Debug", "Playground", "Learn"]) {
    const button = page
      .locator("aside .modes")
      .getByRole("button", { name: mode });
    await button.click();
    await expect(button).toHaveAttribute("aria-current", "page");
    await expect(page.getByLabel("Edit code")).toBeVisible();
  }
  await page.keyboard.press("Control+k");
  await expect(page.locator(".searchbox input")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Light theme" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  if (process.env.CAPTURE)
    await page.screenshot({ path: "../Review-dark.png" });
});

test("production build with deployment headers, migration and backup import", async ({
  page,
}) => {
  const { readFileSync, existsSync } = await import("node:fs");
  const headers = JSON.parse(readFileSync("vercel.json")).headers[0].headers;
  const types = {
    ".js": "text/javascript",
    ".css": "text/css",
    ".html": "text/html",
    ".ttf": "font/ttf",
    ".svg": "image/svg+xml",
  };
  await page.route("https://studio.test/**", (route) => {
    const file = path.join(
      "dist",
      new URL(route.request().url()).pathname.slice(1) || "index.html",
    );
    if (!existsSync(file)) return route.abort();
    return route.fulfill({
      path: file,
      contentType: types[path.extname(file)],
      headers: Object.fromEntries(headers.map((h) => [h.key, h.value])),
    });
  });
  await page.addInitScript(() => {
    localStorage.setItem(
      "codelingo-v3-progress",
      JSON.stringify({ state: { completed: ["read-action"] } }),
    );
  });
  await page.goto("https://studio.test/");
  await expect(page.locator("aside .progressTitle")).toContainText("1 of 61");
  await expect(page.locator("h1").first()).toHaveText("Find the heading");
  await page.locator("aside [aria-label=Preferences]").click();
  const backup = {
    version: 4,
    records: { "read-description": { done: true } },
    drafts: { "read-heading": "<h1>Draft</h1>" },
  };
  await page.locator("input[type=file]").setInputFiles({
    name: "backup.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  await expect(page.getByLabel("Edit code")).toHaveValue("<h1>Draft</h1>");
  await expect(page.locator("aside .progressTitle")).toContainText("2 of 61");
  await page.reload();
  await expect(page.getByLabel("Edit code")).toHaveValue("<h1>Draft</h1>");
});
test("every lesson, project and playground can open", async ({ page }) => {
  await page.goto("/");
  test.setTimeout(120000);
  const ids = await page.evaluate(async () =>
    (await import("/src/curriculum/index.ts")).list.map((x) => x.id),
  );
  for (const id of ids) {
    await page.evaluate((id) => {
      localStorage.setItem(
        "codelingo.studio.4",
        JSON.stringify({ version: 4, last: id, records: {} }),
      );
    }, id);
    await page.reload();
    await expect(page.getByLabel("Edit code"), id).toBeVisible();
    await expect(page.locator(".headline h1"), id).toHaveText(
      await page.evaluate(
        async (id) => (await import("/src/curriculum/index.ts")).get(id).title,
        id,
      ),
    );
  }
});
test("mobile editing and responsive activities", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.getByLabel("Edit code").fill("<button>Join workspace</button>");
  await page.locator("footer .primary").click();
  await expect(page.locator("footer.success")).toBeVisible();
  for (const id of [
    "html-form",
    "resp-cols",
    "project-board",
    "lab-gallery",
    "m3-if",
    "state-focus",
  ]) {
    await page.evaluate(
      (id) =>
        localStorage.setItem(
          "codelingo.studio.4",
          JSON.stringify({ version: 4, records: {}, last: id }),
        ),
      id,
    );
    await page.reload();
    await expect(page.getByLabel("Edit code")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      id,
    ).toBeLessThanOrEqual(360);
  }
});
