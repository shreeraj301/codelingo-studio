module.exports = async ({ p, shot, wait }) => {
  const checks = await p.evaluate(async () => {
    const runner = new TextDecoder().decode(
      Uint8Array.from(atob(__embeddedRunner), (c) => c.charCodeAt(0)),
    );
    const jobs = course.list
        .filter((a) => a.engine)
        .flatMap((a) =>
          a.lab
            ? [[a, "start"]]
            : [
                [a, "goal"],
                [a, "start"],
              ],
        ),
      count = jobs.length,
      failed = [];
    async function run() {
      while (jobs.length) {
        const [a, k] = jobs.pop();
        await new Promise((done) => {
          const f = document.createElement("iframe");
          f.sandbox = "allow-scripts";
          const end = (reason) => {
            if (reason) failed.push([a.id, k, reason]);
            clearTimeout(timeout);
            window.removeEventListener("message", handle);
            f.remove();
            done();
          };
          const timeout = setTimeout(() => end("timeout"), 6500);
          const handle = ({ source, data }) => {
            if (source !== f.contentWindow) return;
            if (data.ready)
              source.postMessage(
                { ...a, files: { ...a.extra, [a.entry]: a[k] }, check: !a.lab },
                "*",
              );
            if (data.done || data.error) {
              const ok =
                !data.error &&
                (a.lab ||
                  (data.checks?.length && data.checks?.every((c) => c.ok)));
              end(
                k === "goal" || a.lab
                  ? ok
                    ? ""
                    : String(
                        data.error ||
                          JSON.stringify(data.checks?.find((c) => !c.ok)),
                      ).slice(0, 76)
                  : ok
                    ? "starter passed"
                    : "",
              );
            }
          };
          window.addEventListener("message", handle);
          f.srcdoc = runner;
          document.body.appendChild(f);
        });
      }
    }
    await Promise.all(Array.from({ length: 4 }, () => run()));
    return [count, failed.length, failed.slice(0, 12)];
  });
  console.log(checks);
  if (checks[1]) throw Error("Engine checks failed");
};
