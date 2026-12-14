import { test, expect } from "@playwright/test";
import { pathToFileURL } from "node:url";
import path from "node:path";
const errors = [];
async function studio(page) {
  if (!(await page.locator(".rail43").isVisible()))
    await page.locator('.bar43 [aria-label="Toggle sidebar"]').click();
  await page.locator('.rail43 [aria-label="Studio"]').click();
}
async function edit(page, text) {
  await page.getByLabel("Edit code").click();
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.insertText(text);
}

test.beforeEach(async ({ page }) => {
  errors.length = 0;
  page.setDefaultTimeout(5000);
  await page.addInitScript(() => {
    if (window === top) window.__qa = {};
  });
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
  await studio(page);
  const result = await page.evaluate(async () => {
    const { list, get } = await import("/src/curriculum/index.ts");
    const { grade } = await import("/src/engine/index.js");
    return {
      failed: list
        .filter(
          (x) =>
            !x.engine &&
            x.scene !== "catalogue" &&
            !x.lab &&
            (grade(x, x.goal) || !grade(x, x.start)),
        )
        .map((x) => [x.id, grade(x, x.goal)]),
      alt: grade(get("read-unit"), "font-size:24px;"),
      count: list.filter((x) => !x.engine && x.scene !== "catalogue" && !x.lab)
        .length,
    };
  });
  expect(result).toEqual({ failed: [], alt: "", count: 116 });
});
test("solve, review, reload and preserve both drafts", async ({ page }) => {
  await page.goto("/");
  await studio(page);
  const editor = page.getByLabel("Edit code");
  await edit(page, "<button>Join workspace</button>");
  await page.locator("footer .primary").click();
  await expect(page.locator("footer.success")).toBeVisible();
  await page.reload();
  await studio(page);
  await expect(editor).toHaveText("<button>Join workspace</button>");
  await page.locator('.rail43 [aria-label="Review"]').click();
  await page.locator(".row43 button").first().click();
  await edit(page, "<button>New review</button>");
  await page.reload();
  await studio(page);
  await expect(editor).toHaveText("<button>New review</button>");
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
  await expect(page.locator(".side43")).toHaveCount(0);
});
test("offline export and layout", async ({ page, context }) => {
  await context.setOffline(true);
  await page.goto(
    pathToFileURL(path.resolve("CodeLingo-Studio-4.3.1.html")).href,
  );
  await studio(page);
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
  await studio(page);
  for (const mode of ["Practice", "Debug", "Playground", "Learn"]) {
    const button = page
      .locator(".bar43 .segments")
      .getByRole("tab", { name: mode });
    await button.click();
    await expect(button).toHaveAttribute("aria-selected", "true");
    await expect(page.getByLabel("Edit code")).toBeVisible();
  }
  await page.keyboard.press("Control+k");
  await expect(page.locator(".finder43 input")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await page.reload();
  await studio(page);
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
  await studio(page);
  await expect(page.locator(".ctxBottom")).toContainText("1 of 180");
  await expect(page.locator("h1").first()).toHaveText("Find the heading");
  await page.locator(".rail43 [aria-label=Preferences]").click();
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
  await studio(page);
  await expect(page.getByLabel("Edit code")).toHaveText("<h1>Draft</h1>");
  await expect(page.locator(".ctxBottom")).toContainText("2 of 180");
  await page.reload();
  await studio(page);
  await expect(page.getByLabel("Edit code")).toHaveText("<h1>Draft</h1>");
});
test("every lesson, project and playground can open", async ({ page }) => {
  await page.goto("/");
  await studio(page);
  test.setTimeout(120000);
  const ids = await page.evaluate(async () =>
    (await import("/src/curriculum/index.ts")).list.map((x) => x.id),
  );
  expect(ids.length).toBe(400);
  const failed = await page.evaluate(async (ids) => {
    const failures = [];
    for (const id of ids) {
      const activity = course.find(id);
      __qa.go(activity);
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      for (
        let retry = 0;
        retry < 40 &&
        !document
          .querySelector(".headline h1")
          ?.textContent.includes(activity.title);
        retry++
      )
        await new Promise((r) => setTimeout(r, 25));
      if (
        !document.querySelector(".cm-content")?.offsetWidth ||
        !document
          .querySelector(".headline h1")
          ?.textContent.includes(activity.title)
      )
        failures.push(id);
    }
    return failures;
  }, ids);
  expect(failed).toEqual([]);
});
test("mobile editing and responsive activities", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await studio(page);
  await edit(page, "<button>Join workspace</button>");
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
    await studio(page);
    await expect(page.getByLabel("Edit code")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      id,
    ).toBeLessThanOrEqual(360);
  }
});
