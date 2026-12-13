import { gradeMarkup } from "./html.js";
import { seatRunner } from "./logic.ts";
export { markup } from "./html.js";
export { compare, output } from "./logic.ts";
import { interpret, supportedClasses } from "./classes.ts";
const cssName = (k) => k.replace(/[A-Z]/g, (x) => "-" + x.toLowerCase());
export const table = {};
for (const t of supportedClasses)
  table[t] = Object.fromEntries(
    Object.entries(interpret(t).style).map(([k, v]) => [cssName(k), v]),
  );
for (const n of [0, 1, 2, 3, 4, 5, 6, 8, 10, 12]) {
  const v = n * 4 + "px";
  Object.assign(table, {
    ["p-" + n]: { padding: v },
    ["px-" + n]: { "padding-left": v, "padding-right": v },
    ["py-" + n]: { "padding-top": v, "padding-bottom": v },
    ["gap-" + n]: { gap: v },
  });
}
for (const [key, val] of Object.entries({
  "blue-800": "#1e40af",
  "green-100": "#dcfce7",
  "green-800": "#166534",
  "slate-100": "#f1f5f9",
  "slate-900": "#0f172a",
  "slate-700": "#334155",
  "slate-600": "#475569",
  white: "#fff",
  "blue-600": "#2563eb",
  "slate-800": "#1e293b",
  "slate-300": "#cbd5e1",
})) {
  table["bg-" + key] = { "background-color": val };
  table["text-" + key] = { color: val };
}
for (const n of [1, 2, 3, 4])
  table["grid-cols-" + n] = {
    "grid-template-columns": "repeat(" + n + ",minmax(0,1fr))",
  };
Object.assign(table, {
  grid: { display: "grid" },
  block: { display: "block" },
  "flex-wrap": { "flex-wrap": "wrap" },
  "text-3xl": { "font-size": "30px" },
  "outline-none": { "outline-style": "none" },
  "outline-2": {
    "outline-style": "solid",
    "outline-width": "2px",
    "outline-color": "#2563eb",
  },
  "outline-offset-4": { "outline-offset": "4px" },
  "opacity-50": { opacity: "0.5" },
  "opacity-100": { opacity: "1" },
  "items-start": { "align-items": "flex-start" },
  "text-center": { "text-align": "center" },
});
export const options = Object.keys(table);
const allowed = new Set([
  ...Object.values(table).flatMap(Object.keys),
  ..."padding-inline padding-block margin margin-top margin-left margin-bottom margin-right border border-width border-style border-color box-sizing min-width max-width min-height max-height height overflow background line-height flex-grow flex-shrink flex-basis row-gap column-gap place-items justify-items text-align".split(
    " ",
  ),
]);
const family = (k) =>
  k.startsWith("outline-") && k !== "outline-offset" ? "outline" : k;
export const keyOf = (t) => {
  const bits = t.split(":"),
    last = bits.pop();
  return (
    bits.join(":") + "|" + family(Object.keys(table[last] || {})[0] || last)
  );
};
export function styleOf(x, line, wide = true, state = "Rest") {
  const style = {},
    bad = [],
    seen = new Set();
  if (x.kind === "CSS") {
    for (const d of line
      .split(";")
      .map((z) => z.trim())
      .filter(Boolean)) {
      const i = d.indexOf(":"),
        k = d.slice(0, i).trim().toLowerCase(),
        v = d.slice(i + 1).trim();
      if (
        i < 1 ||
        !allowed.has(k) ||
        !v ||
        v.length > 110 ||
        /[{}<>\\@]|url|image|var\(|expression|attr\(|paint\(|(?<![a-f0-9#])\d{5}/i.test(
          v,
        ) ||
        !CSS.supports(k, v)
      ) {
        bad.push(
          "Check “" + d.slice(0, 42) + "”. Use a supported property and value.",
        );
        continue;
      }
      style[k] = v;
    }
  } else if (x.kind === "Tailwind") {
    const tokens = line
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .sort(
        (a, b) =>
          a.split(":").length - b.split(":").length || a.localeCompare(b),
      );
    for (const t of tokens) {
      const parts = t.split(":"),
        k = parts.pop(),
        p = table[k];
      if (
        !p ||
        !Object.hasOwn(table, k) ||
        parts.some((v) => !["md", "hover", "focus", "disabled"].includes(v))
      ) {
        bad.push("Unknown utility “" + t + "”. Check the class list.");
        continue;
      }
      if (parts.some((v) => (v === "md" ? !wide : v !== state.toLowerCase())))
        continue;
      const id = keyOf(t);
      if (seen.has(id)) {
        bad.push(
          "Conflicting " +
            id.split("|")[1] +
            " utilities. Keep one for this state.",
        );
        continue;
      }
      seen.add(id);
      Object.assign(style, p);
    }
  }
  return { style, error: bad[0] };
}
const expand = {
  padding: ["padding-top", "padding-bottom", "padding-left", "padding-right"],
  gap: ["row-gap", "column-gap"],
  border: ["top", "bottom", "left", "right"].flatMap((side) =>
    ["color", "width", "style"].map((k) => "border-" + side + "-" + k),
  ),
  "place-items": ["align-items", "justify-items"],
  overflow: ["overflow-x", "overflow-y"],
};
let box;
function computed(style, keys, w) {
  if (!box) {
    box = document.createElement("div");
    box.style.cssText =
      "position:fixed;left:-10000px;top:0;visibility:hidden;contain:strict;height:160px;font:16px Arial";
    document.body.append(box);
  }
  box.style.width = w + "px";
  const node = document.createElement("div");
  node.style.cssText =
    "display:block;box-sizing:content-box;line-height:normal;min-width:0";
  for (const [k, v] of Object.entries(style)) node.style.setProperty(k, v);
  box.replaceChildren(node);
  const css = getComputedStyle(node);
  return keys.map((k) => css.getPropertyValue(k));
}
export function grade(x, line) {
  if (x.lab) return "";
  if (!line.trim()) return "Add your solution first.";
  if (x.kind === "HTML") return gradeMarkup(x, line);
  if (x.kind === "Logic")
    return seatRunner.run({ source: line, activity: x }).message;
  const keys = [
    ...new Set(
      [false, true].flatMap((w) =>
        ["Rest", "Focus", "Hover", "Disabled"].flatMap((s) =>
          Object.keys(styleOf(x, x.goal, w, s).style).flatMap(
            (k) => expand[k] || [k],
          ),
        ),
      ),
    ),
  ];
  for (const wide of [false, true])
    for (const state of x.states
      ? ["Rest", "Hover", "Focus", "Disabled"]
      : ["Rest"]) {
      const a = styleOf(x, line, wide, state),
        b = styleOf(x, x.goal, wide, state);
      if (a.error) return a.error;
      if (x.id === "box-width" && !a.style.width?.endsWith("%"))
        return "Use a percentage so the width follows its parent.";
      const width = wide ? 324 : 218,
        g = computed(a.style, keys, width),
        want = computed(b.style, keys, width);
      const i = g.findIndex((v, i) => v !== want[i]);
      if (i >= 0)
        return (
          (x.responsive ? (wide ? "Desktop · " : "Mobile · ") : "") +
          (x.states ? state + " · " : "") +
          "Check " +
          keys[i] +
          ". Expected " +
          want[i] +
          ", got " +
          g[i] +
          "."
        );
    }
  return "";
}
export const toJS = (style) =>
  Object.fromEntries(
    Object.entries(style).map(([k, v]) => [
      k.replace(/-([a-z])/g, (_, a) => a.toUpperCase()),
      v,
    ]),
  );
export const cssText = (o) =>
  Object.entries(o)
    .map(([k, v]) => k + ": " + v + ";")
    .join("\n");
export function choices(x) {
  if (x.kind === "Logic")
    return [
      ...new Set([
        "seats < 3",
        "seats > 3",
        "seats >= 3",
        "seats === 0",
        "seats === 1",
        "seats <= 2",
        "seats <= 4",
        "seats > 0",
      ]),
    ];
  if (x.kind === "HTML")
    return [
      ...new Set([
        ...((x.start + " " + x.goal).match(/<\/?\w+[^>]*>/g) || []),
        "<p>",
        "</p>",
        "<h2>",
        "</h2>",
        "<button>",
        "</button>",
      ]),
    ];
  if (x.kind === "CSS")
    return [
      ...new Set(
        (x.goal + ";" + x.start + ";padding: 8px;display: flex;gap: 12px;")
          .split(";")
          .map((v) => v.trim())
          .filter(Boolean),
      ),
    ].sort();
  return [
    ...new Set(
      (
        x.start +
        " " +
        x.goal +
        " px-4 py-2 rounded-md bg-white text-black gap-2 flex"
      ).split(" "),
    ),
  ].sort();
}
export function put(x, line, t) {
  if (x.kind === "Logic") return t;
  if (x.kind === "Tailwind")
    return [
      ...line.split(/\s+/).filter((a) => a && keyOf(t) !== keyOf(a)),
      t,
    ].join(" ");
  if (x.kind === "CSS")
    return (
      line
        .split(";")
        .map((d) => d.trim())
        .filter((d) => d && d.split(":")[0] !== t.split(":")[0])
        .concat(t)
        .join(";\n") + ";"
    );
  return line + t;
}
