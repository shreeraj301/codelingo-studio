const { chromium } = require("playwright");
(async () => {
  const b = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || undefined,
  });
  try {
    const p = await b.newPage({
      viewport: {
        width: +process.argv[2] || 1440,
        height: +process.argv[3] || 900,
      },
    });
    p.setDefaultTimeout(3000);
    p.on("pageerror", (e) => {
      process.exitCode = 1;
      console.log("ERR", e.message.slice(0, 220), e.stack.slice(0, 270));
    });
    p.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        !msg.text().includes("focus-without-user-activation")
      )
        console.log("console", msg.text().slice(0, 130));
    });
    await p.addInitScript(() => {
      if (self === top) window.__qa = {};
    });
    await p.goto(
      require("node:url").pathToFileURL(
        process.cwd() +
          "/CodeLingo-Studio-" +
          require("../../package.json").version +
          ".html",
      ).href,
    );
    const wait = (n = 350) => p.waitForTimeout(n),
      shot = async (n) => {
        await wait();
        await p.screenshot({ path: n + ".png" });
      };
    await wait();
    await require("./" + (process.argv[4] || "regression.cjs"))({
      p,
      shot,
      wait,
    });
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e.message.slice(0, 400), e.stack?.slice(0, 470));
  process.exitCode = 1;
});
