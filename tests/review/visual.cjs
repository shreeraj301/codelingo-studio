module.exports = async ({ p, shot, wait }) => {
  const click = async (s) => {
    await p.locator(s).first().click();
    await wait(170);
  };
  const nav = async (n) => {
    if (!(await p.locator(".rail43").isVisible()))
      await click(".bar43 .icon43");
    await click('.rail43 [aria-label="' + n + '"]');
  };
  const open = async (t) => {
    await p.evaluate((t) => __qa.go(course.list.find((a) => a.title === t)), t);
    await wait(760);
  };
  const snap = async (s) => {
    await p.mouse.move(1, 1);
    await shot("inspect-" + s);
  };
  const check = async (name) => {
    const bad = await p.evaluate(() =>
      [
        ...document.querySelectorAll(
          "body,.page43,.ctxScroll,.segments,.trackList,.filters43,.pageTitle,.bar43,.content43,.cat-bottom,.footerActions,.sideBody,.headline,.study,.unit43,.row43,.setting43,.projectRow,.pathItem,.cat-source,.mobile43,.manual,.reactChoices",
        ),
      ]
        .filter((x) => x.clientWidth && x.scrollWidth > x.clientWidth + 2)
        .map((x) => x.className + " " + (x.scrollWidth - x.clientWidth)),
    );
    if (bad.length) throw Error(name + JSON.stringify(bad.slice(0, 5)));
  };
  for (const width of [1440, 390, 320, 768, 1024]) {
    await p.setViewportSize({ width, height: width < 500 ? 812 : 900 });
    for (const name of [
      "Home",
      "Curriculum",
      "Projects",
      "Review",
      "Preferences",
    ]) {
      await nav(name);
      await check(width + name);
      if (
        (width === 320 && name !== "Curriculum") ||
        (width === 1440 && name === "Review")
      )
        await snap(width + name);
      if (name === "Review") {
        if (width <= 520) {
          await click(".reviewViews .choice");
          await click("[role=option]:nth-child(3)");
        } else await click(".pageTitle [role=tab]:nth-child(3)");
        await check(width + "Study");
        if (width === 320) await snap("study");
      }
    }
    await open("Change the action");
    await click(".cm-content");
    await p.keyboard.press("Control+a");
    await p.keyboard.insertText("<button>Join workspace</button>");
    await click(".primary");
    await check(width + "solved");
    if (width === 390 || width === 1440) await snap(width + "solved");
    await open("Booking Studio");
    await check(width + "booking");
    if (width === 1440) await snap("booking");
    if (width === 390) {
      await click(".cat-mobile button:nth-child(2)");
      await snap("booking-m");
    }
  }
  console.log("visual diagnostics complete");
};
