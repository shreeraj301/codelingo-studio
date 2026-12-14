module.exports = async ({ p, shot, wait }) => {
  const result = await p.evaluate(async () => {
    const rect = (el) => {
      if (!el) return null;
      let { x, y, width, height } = el.getBoundingClientRect();
      return [x, y, width, height].map(Math.round);
    };
    let all = {},
      problems = [],
      cases = 0,
      bad = [];
    for (const a of course.list) {
      if (!a.engine && !a.lab && a.scene !== "catalogue") {
        cases++;
        try {
          const err = course.grade(a, a.goal);
          if (err || !course.grade(a, a.start))
            bad.push([a.id, err?.slice(0, 36)]);
        } catch (e) {
          bad.push([a.id, e.message.slice(0, 50)]);
        }
      }
      __qa.go(a);
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r)),
      );
      for (
        let wait = 0;
        wait < 50 &&
        (!document
          .querySelector(".headline h1")
          ?.textContent.includes(a.title) ||
          !document.querySelector(".cm-line")?.offsetHeight);
        wait++
      )
        await new Promise((r) => setTimeout(r, 20));
      let $ = (s) => document.querySelector(s),
        box = rect($(".cm-line")),
        frame = rect($(".frame,.cat-frame")),
        preview = rect($(".preview,.cat-preview")),
        task = $(".task,.cat-task");
      if (
        !box ||
        !frame ||
        !preview ||
        $("select") ||
        !$(".headline h1") ||
        !$(".headline h1").textContent.includes(a.title)
      )
        problems.push([a.id, $(".headline h1")?.textContent]);
      const point = JSON.stringify([box?.slice(0, 2), frame, preview]);
      all[point] ??= [0, a.id];
      all[point][0]++;
      if (!$(".shell43")) break;
    }
    return {
      cases,
      bad: bad.slice(0, 6),
      totalBad: bad.length,
      all,
      issues: problems.length,
      problems: problems.slice(0, 6),
    };
  });
  console.log(result);
  if (result.issues || result.totalBad || Object.keys(result.all).length !== 1)
    throw Error("Activity check failed");
};
