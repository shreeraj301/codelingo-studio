let worker,
  queue = Promise.resolve();
async function compiler() {
  const bytes = globalThis.__checker
    ? Uint8Array.from(atob(globalThis.__checker), (c) => c.charCodeAt(0))
    : await (await fetch("/compiler.gz")).arrayBuffer();
  const source = new Blob([bytes]).stream();
  const stream =
    new Uint8Array(bytes)[0] === 0x1f
      ? source.pipeThrough(new DecompressionStream("gzip"))
      : source;
  const url = URL.createObjectURL(
    new Blob([await new Response(stream).arrayBuffer()], {
      type: "text/javascript",
    }),
  );
  try {
    return new Worker(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}
export function checkTypes(files) {
  const run = async () => {
    try {
      const active = await (worker ??= compiler());
      return new Promise((resolve) => {
        function failed() {
          clearTimeout(timeout);
          active.terminate();
          worker = null;
          resolve(["Type checker unavailable. Try again."]);
        }
        const timeout = setTimeout(failed, 12000);
        active.onerror = failed;
        active.onmessage = (event) => {
          clearTimeout(timeout);
          resolve(event.data);
        };
        active.postMessage(files);
      });
    } catch {
      worker = null;
      return ["Could not start the TypeScript compiler."];
    }
  };
  return (queue = queue.then(run, run));
}
