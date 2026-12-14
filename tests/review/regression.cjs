module.exports = async ({ p, shot, wait }) => {
  const assert = require("node:assert/strict");
  const tap = async (s) => {
    await p.locator(s).first().click();
    await wait(120);
  };
  const nav = async (n) => tap('.rail43 [aria-label="' + n + '"]');
  const load = () =>
    p.evaluate(() => JSON.parse(localStorage.getItem(course.key)));
  const open = async (t) => {
    await p.evaluate((t) => __qa.go(course.list.find((a) => a.title === t)), t);
    await wait(640);
  };
  const type = async (text) => {
    await tap(".cm-content");
    await p.keyboard.press("Control+a");
    await p.keyboard.insertText(text);
    await wait(400);
  };
  await nav("Studio");
  await type("<button>Join workspace</button>");
  await tap(".primary");
  assert((await load()).records["read-action"].done);
  await tap(".primary");
  assert.equal(await p.locator(".headline h1").innerText(), "Find the heading");
  await tap(".manual button");
  assert.equal(await p.locator(".side43").count(), 1);
  await p.keyboard.press("Escape");
  await tap(".ctxScroll > .choice");
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await wait(450);
  assert.equal(
    (await p.locator(".ctxScroll > .choice").innerText()).trim(),
    "JavaScript",
  );
  await tap(".bar43 .segments button:nth-child(3)");
  await tap(".bar43 .segments button:nth-child(4)");
  await p.keyboard.press("Control+k");
  await p.keyboard.insertText("Dead link");
  await p.keyboard.press("Enter");
  await wait(270);
  assert.equal(await p.locator(".headline h1").innerText(), "Dead link");
  await type('<a href="/archive">Archive</a>');
  await tap('[aria-label="Reset"]');
  assert.equal(await p.locator(".confirm43").count(), 1);
  await p.keyboard.press("Escape");
  await nav("Curriculum");
  await tap(".row43 .icon43");
  await p.reload();
  await wait();
  await nav("Studio");
  assert.match(await p.locator(".cm-content").innerText(), /archive/);
  assert.equal((await load()).records["read-action"].attempts, 1);
  assert.equal(
    await p.evaluate(() => JSON.parse(localStorage.studio43).saved.length),
    1,
  );
  for (const a of await p.evaluate(() =>
    course.list
      .filter((a) => a.scene === "catalogue" && !a.lab)
      .map((a) => ({ id: a.id, goal: a.goal, title: a.title })),
  )) {
    await open(a.title);
    await type(a.goal);
    await tap(".cat-check");
    await wait(500);
    assert.match(await p.locator(".cat-feedback").textContent(), /Correct/);
  }
  await open("Taskflow");
  await tap(".cat-hint");
  assert.equal(await p.locator(".side43").count(), 1);
  await p.keyboard.press("Escape");
  await tap(".versions");
  assert.equal(await p.locator(".side43").count(), 1);
  await p.keyboard.press("Escape");
  await nav("Preferences");
  const exported = p.waitForEvent("download");
  await tap('button:text-is("Export backup")');
  const dl = await exported;
  await p.locator("input[type=file]").setInputFiles({
    name: "restore.json",
    mimeType: "application/json",
    buffer: require("fs").readFileSync(await dl.path()),
  });
  await wait(350);
  assert.match(await p.locator(".toast").innerText(), /merged/);
  assert.equal(await p.locator("select").count(), 0);
  console.log("Interaction checks passed");
};
