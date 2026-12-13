import { build } from "vite";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
await build();
const read = (file) => readFileSync("dist/" + file, "utf8");
const data = (file, type) =>
  "data:" + type + ";base64," + readFileSync("dist/" + file).toString("base64");
const icon = data("favicon.svg", "image/svg+xml");
const files = readdirSync("dist/assets");
const asset = (ext) => {
  const matches = files.filter((f) => f.endsWith(ext));
  if (matches.length !== 1) throw Error("Expected one " + ext);
  return read("assets/" + matches[0]);
};
const css = asset(".css").replace(/\/Geist(Mono)?\.ttf/g, (f) =>
  data(f.slice(1), "font/ttf"),
);
const js = asset(".js")
  .replaceAll("/favicon.svg", icon)
  .replace(/<\/script/gi, "<\\/script");
const html = read("index.html")
  .replace("/favicon.svg", icon)
  .replace(/<script[^>]+><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]+>/, () => "<style>" + css + "</style>")
  .replace("</body>", () => '<script type="module">' + js + "</script></body>");
writeFileSync("CodeLingo-Studio-4.0.2.html", html);
