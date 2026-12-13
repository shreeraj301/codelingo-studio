import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, rm } from "node:fs/promises";

const source = new URL("../release/codelingo-studio-4.0.html", import.meta.url);
const output = new URL("../dist/", import.meta.url);
const html = await readFile(source);
const digest = createHash("sha256").update(html).digest("hex");
if (digest !== "b9d30ff61f2b14f2718b0841f020c6b8bf57b6d4ab87a4fac1e2a3940bd398cb") {
  throw new Error("Release differs from the reviewed CodeLingo Studio 4.0 export.");
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await copyFile(source, new URL("index.html", output));
for (const file of ["og.jpg", "favicon.svg"]) {
  await copyFile(new URL("../public/" + file, import.meta.url), new URL(file, output));
}
console.log("Built CodeLingo Studio 4.0");
