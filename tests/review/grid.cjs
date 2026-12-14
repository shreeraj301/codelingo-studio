module.exports = async ({ p, shot, wait }) => {
  const widths = [320, 390, 768, 820, 1024, 1132, 1280, 1440, 1632, 1920];
  const problems = [];
  const snapshots = {};
  for (const width of widths) {
    await p.setViewportSize({
      width,
      height: width === 320 ? 664 : width === 1280 ? 720 : 900,
    });
    for (const title of [
      "Invitation",
      "Dead link",
      "Change the action",
      "Filter by category",
      "Metrics dashboard",
      "Taskflow",
    ]) {
      await p.evaluate(
        (t) => __qa.go(course.list.find((a) => a.title === t)),
        title,
      );
      await wait(260);
      await p.locator(".cm-line").first().waitFor({ state: "visible" });
      const { x, y, bad } = await p.evaluate(() => {
        const bad = [],
          q = (s) => document.querySelector(s),
          box = (s) => q(s)?.getBoundingClientRect();
        const { x, y } = box(".cm-line") || {};
        for (let key of [
          ".bar43",
          ".desk43",
          ".workspace",
          ".frame",
          ".cat-frame",
          ".cat-source .cat-bar",
          ".editor .bar",
          ".cat-bottom",
          "footer",
          ".cat-mobile",
          ".bar43 .segments",
          ".cat-bottom>div",
          ".footerActions",
        ]) {
          const e = q(key);
          if (e && e.clientWidth && e.scrollWidth - e.clientWidth > 2)
            bad.push(key + " +" + (e.scrollWidth - e.clientWidth));
        }
        for (const [a, b] of [
          [".lab-files", ".cat-source .cat-bar>div"],
          [".headline h1", ".headline button"],
          [".bar43 .segments", ".utilities"],
          [".cat-bottom>div", ".cat-check"],
        ]) {
          if (box(a)?.width && box(b)?.width && box(a).right > box(b).left + 1)
            bad.push(a + " overlap " + Math.round(box(a).right - box(b).left));
        }
        if (
          q(".cat-mobile")?.offsetWidth &&
          box(".cat-mobile button").bottom > box(".cat-mobile").bottom
        )
          bad.push("tabs offset");
        return { x, y, bad };
      });
      const xy = [x, y].map(Math.round).join("/");
      snapshots[width] ??= {};
      snapshots[width][xy] = (snapshots[width][xy] || 0) + 1;
      if (bad.length) problems.push([width, title, bad.join(",")]);
    }
  }
  console.log(snapshots, problems.length, problems.slice(0, 20));
  if (
    problems.length ||
    Object.values(snapshots).some((map) => Object.keys(map).length !== 1)
  )
    throw Error("Layout check failed");
};
