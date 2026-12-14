module.exports = async ({ p, shot, wait }) => {
  const tap = async (s) => {
    await p.locator(s).first().click();
    await wait(180);
  };
  const nav = async (n) => tap('.rail43 [aria-label="' + n + '"]');
  const screen = async (n) => {
    await p.mouse.move(10, 8);
    await shot("CodeLingo-4.3.1-" + n);
  };
  const open = async (t) => {
    await p.evaluate((t) => __qa.go(course.list.find((a) => a.title === t)), t);
    await wait(1000);
  };
  await screen("Home");
  await nav("Studio");
  await tap(".manual button");
  await screen("Notes");
  await p.keyboard.press("Escape");
  await tap('.bar43 [aria-label="Dark theme"]');
  await open("Invitation");
  await screen("Studio");
  await tap(".ctxScroll>.choice");
  await screen("Track-menu");
  await p.keyboard.press("Escape");
  await open("Metrics dashboard");
  await wait(650);
  await screen("React");
  await nav("Projects");
  await screen("Projects");
  await nav("Curriculum");
  await tap(".trackList button:nth-child(2)");
  await wait(350);
  await screen("Curriculum");
  await p.setViewportSize({ width: 390, height: 844 });
  await screen("Mobile");
  await open("Taskflow");
  await screen("Mobile-code");
  await tap(".cat-mobile button:nth-child(2)");
  await screen("Mobile-preview");
  console.log("done");
};
