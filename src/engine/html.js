const tags =
  "article section nav main header footer h1 h2 h3 form input label button a p ul ol li span strong div".split(
    " ",
  );
export function markup(code) {
  const root = { children: [] },
    stack = [root];
  let error = "";
  for (const raw of code.match(/<[^>]*>|[^<]+|</g) || []) {
    const token = raw.trim().replace(/\s+/g, " ");
    if (!token) continue;
    const parent = stack.at(-1);
    if (token[0] !== "<") {
      parent.children.push(token);
      continue;
    }
    const m = token.match(/^<(\/?)([a-z1-9]+)([^>]*)>$/i),
      tag = m?.[2].toLowerCase();
    if (!tags.includes(tag) || stack.length > 16) {
      error = "Check your tags. Use the HTML reference for supported elements.";
      break;
    }
    if (m[1]) {
      if (m[3].trim()) {
        error = "Remove attributes from the closing tag.";
        break;
      }
      if (parent.tag !== tag) {
        error = "Check the closing tag for " + (parent.tag || tag) + ".";
        break;
      }
      stack.pop();
      continue;
    }
    let attrs = {},
      tail = m[3].trim().replace(/\/$/, "").trim();
    while (tail) {
      const a = tail.match(
        /^(type|for|id|href|required|name|placeholder|disabled|value|class)\b(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s]+)))?/i,
      );
      if (!a) {
        error = "Unsupported attribute near " + tail.slice(0, 18);
        break;
      }
      const key = a[1].toLowerCase(),
        v = a[2] ?? a[3] ?? a[4] ?? "";
      if (key === "href" && !/^\/[a-z0-9/-]*$/i.test(v)) {
        error = "Use a local path starting with /.";
        break;
      }
      if (
        key === "type" &&
        !/^(email|search|text|button|submit|checkbox|password|number|reset)$/.test(
          v,
        )
      ) {
        error = "Check the control type.";
        break;
      }
      if (Object.hasOwn(attrs, key)) {
        error = "Duplicate " + key + " attribute.";
        break;
      }
      attrs[key] = ["required", "disabled"].includes(key) ? true : v;
      tail = tail.slice(a[0].length).trim();
    }
    const node = {
      tag,
      attrs: Object.fromEntries(Object.entries(attrs).sort()),
      children: [],
    };
    parent.children.push(node);
    if (tag !== "input") stack.push(node);
    if (error) break;
  }
  if (stack.length > 1 && !error)
    error = "Close the " + stack.at(-1).tag + " element.";
  return { root, error };
}
function htmlDiff(a, b) {
  if (typeof b === "string")
    return a === b ? "" : "Check the visible wording. Expected “" + b + "”.";
  if (!a || a.tag !== b.tag)
    return (
      "Expected " +
      (b.tag === "input" ? "an input" : "a <" + b.tag + "> element") +
      " here."
    );
  for (const [k, v] of Object.entries(b.attrs || {}))
    if (a.attrs[k] !== v) return "Check " + k + " on <" + a.tag + ">.";
  if (
    a.attrs?.type &&
    b.attrs?.type === undefined &&
    a.attrs.type !== "button" &&
    a.tag === "button"
  )
    return "Keep a standard button.";
  if (a.attrs?.disabled && !b.attrs?.disabled)
    return "This control must be enabled.";
  if (a.children.length !== b.children.length)
    return (
      "Check the number of elements inside " + (b.tag || "the preview") + "."
    );
  for (let i = 0; i < b.children.length; i++) {
    const d = htmlDiff(a.children[i], b.children[i]);
    if (d) return d;
  }
  return "";
}
export function gradeMarkup(x, line) {
  const a = markup(line);
  if (a.error) return a.error;
  const formIds = new Set();
  function fix(node, inForm = false) {
    if (!node?.tag) return;
    const attrs = node.attrs;
    if (inForm && node.tag === "button" && attrs.type == null)
      attrs.type = "submit";
    if (node.tag === "input" && attrs.type == null) attrs.type = "text";
    if (attrs.id) {
      if (formIds.has(attrs.id)) return "Each field needs a unique id.";
      formIds.add(attrs.id);
    }
    for (const child of node.children) {
      const err = fix(child, inForm || node.tag === "form");
      if (err) return err;
    }
  }
  const b = markup(x.goal);
  for (const child of a.root.children) {
    const err = fix(child);
    if (err) return err;
  }
  formIds.clear();
  for (const child of b.root.children) fix(child);
  return htmlDiff(a.root, b.root);
}
