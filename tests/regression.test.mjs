import assert from "node:assert/strict";
import { list } from "../src/curriculum/index.ts";
import { grade } from "../src/engine/index.js";
import {
  loadProgress as boot,
  mergeProgress as merge,
  key,
} from "../src/progress/storage.js";
const db = {};
Object.defineProperty(globalThis, "localStorage", {
  value: { getItem: (key) => JSON.stringify(db[key]) ?? null },
  configurable: true,
});
globalThis.matchMedia = () => ({ matches: false });
const graded = list.filter((x) => !x.lab && ["Logic", "HTML"].includes(x.kind));
assert.equal(list.length, 136);
assert.equal(new Set(list.map((x) => x.id)).size, 136);
for (const x of graded) {
  assert.equal(grade(x, x.goal), "", x.id);
  assert.ok(grade(x, x.start), x.id);
  assert.ok(grade(x, ""), x.id);
}
const check = (id, src, expected) =>
  assert.equal(
    !grade(
      list.find((x) => x.id === id),
      src,
    ),
    expected,
    id + " " + src,
  );
check("read-action", '<button type="button">Join workspace</button>', true);
check(
  "html-form",
  '<form><label for="city">City</label><input type="text" id="city"><button>Save</button></form>',
  true,
);
check("d-submit", "<form><button>Preview</button></form>", false);
check("read-action", "<button disabled>Join workspace</button>", false);
check("read-action", "<button>Join workspace</button type>", false);
check(
  "html-label",
  '<label for="name">Name</label><input id="name" id="name">',
  false,
);
check("m3-if", "seats <= 2", true);
check("m3-if", "3 > seats", true);
check("m3-if", "seats <= 3", false);
const id = "read-action";
db["codelingo-progress"] = {
  state: { completed: ["read-heading", "unknown"] },
};
db["codelingo-v3-progress"] = {
  state: { completed: [id, "read-description"] },
};
const before = boot();
assert.equal(Object.keys(before.records).length, 3);
assert.equal(before.last, "read-rule");
db[key] = {
  version: 4,
  records: { [id]: { done: true, hint: true, attempts: 4, level: 2, due: 42 } },
  drafts: { [id]: "solved" },
  last: id,
  activeReview: id,
  reviewDraft: { id, text: "retry", help: true },
};
const current = boot();
assert.equal(current.records[id].level, 2);
assert.equal(current.records[id].hint, true);
assert.equal(current.records[id].due, 42);
assert.equal(current.reviewDraft.text, "retry");
assert.equal(current.drafts[id], "solved");
assert.equal(Object.keys(current.records).length, 3);
const backup = {
  version: 4,
  records: {},
  drafts: { [id]: "older", "html-form": "draft" },
  saved: [{ id: "lab-invite", name: "Test", code: "a" }],
};
const merged = merge(current, backup);
assert.equal(merged.drafts[id], "solved");
assert.equal(merged.drafts["html-form"], "draft");
assert.equal(merge(merged, backup).saved.length, 1);
assert.throws(() => merge(current, { version: 4, records: [] }));
db[key] = { ...current, records: {} };
assert.equal(Object.keys(boot().records).length, 0);
console.log(
  "Passed 136 ID checks, " +
    graded.length +
    " HTML and logic activities, alternatives, migration, review recovery and backup merges.",
);
