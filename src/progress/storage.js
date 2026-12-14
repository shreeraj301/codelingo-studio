import { workspaces, core } from "../curriculum/index.ts";
export const key = "codelingo.studio.4";
function read(k) {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
}
const days = [1, 3, 7, 14, 30];
export const now = () => Date.now();
export const nextDate = (i) => now() + 86400000 * days[Math.min(i, 4)];
const placementAnswers = (values) =>
  Array.isArray(values)
    ? values.filter((v) => Number.isInteger(v) && v >= 0 && v <= 2).slice(0, 32)
    : [];
export function mergeProgress(base, data, local = false) {
  const old = data?.state?.completed;
  const is4 =
    data?.version === 4 &&
    data.records &&
    typeof data.records === "object" &&
    !Array.isArray(data.records);
  if (!is4 && !Array.isArray(old)) throw Error("Not a CodeLingo backup");
  const records = { ...base.records },
    drafts = { ...base.drafts },
    saved = [...base.saved],
    origins = { ...base.origins };
  for (const a of workspaces) {
    const id = a.id,
      rec = data.records?.[id];
    if (
      !a.lab &&
      !records[id]?.done &&
      (rec?.done === true || (Array.isArray(old) && old.includes(id)))
    ) {
      records[id] = {
        done: true,
        hint: !!rec?.hint,
        assisted: rec?.assisted !== false,
        level: Math.max(0, Math.min(5, Number(rec?.level) || 0)),
        attempts: Math.max(0, +rec?.attempts || 0),
        due: Number(rec?.due) || now(),
      };
    } else if (local && rec && typeof rec === "object" && !a.lab)
      records[id] = { attempts: +rec.attempts || 0, hint: !!rec.hint };
    if (records[id] && rec?.applied) records[id].applied = true;
    if (records[id] && typeof rec?.mistake?.text === "string")
      records[id].mistake = {
        text: rec.mistake.text.slice(0, 800),
        time: Number(rec.mistake.time) || 0,
      };
    const draft = data.drafts?.[id];
    if (is4 && typeof draft === "string" && drafts[id] == null) {
      drafts[id] = draft;
      if (
        a.lab &&
        workspaces.some((x) => x.id === data.origins?.[id] && x.kind === a.kind)
      )
        origins[id] = data.origins[id];
    }
  }
  for (const v of Array.isArray(data.saved) ? data.saved : []) {
    if (
      !workspaces.some((a) => a.lab && a.id === v?.id) ||
      typeof v.code !== "string" ||
      typeof v.name !== "string"
    )
      continue;
    if (
      !saved.some(
        (z) => z.id === v.id && z.name === v.name && z.code === v.code,
      )
    )
      saved.push({
        id: v.id,
        name: v.name,
        code: v.code,
        origin: workspaces.some((a) => a.id === v.origin) ? v.origin : null,
      });
  }
  return {
    records,
    drafts,
    saved,
    origins,
    placement: base.placement?.length
      ? base.placement
      : placementAnswers(data.placement),
  };
}
export function loadProgress() {
  const raw = read(key);
  let initial = {
    version: 4,
    records: {},
    drafts: {},
    saved: [],
    origins: {},
    dark:
      read("studio.dark") ??
      read("studio3.dark") ??
      matchMedia("(prefers-color-scheme:dark)").matches,
    quiet: false,
    grid: true,
    split: 46,
  };
  if (
    raw?.version === 4 &&
    raw.records &&
    typeof raw.records === "object" &&
    !Array.isArray(raw.records)
  ) {
    Object.assign(initial, mergeProgress(initial, raw, true));
    for (const k of ["dark", "quiet", "large", "fold", "grid"])
      if (typeof raw[k] === "boolean") initial[k] = raw[k];
    if (Number.isFinite(raw.split))
      initial.split = Math.min(65, Math.max(35, raw.split));
    for (const k of ["last", "tab0", "tab1", "tab2", "tab3"])
      if (
        workspaces.some(
          (a) => a.id === raw[k] && (k === "last" || k === "tab" + a.mode),
        )
      )
        initial[k] = raw[k];
    if (
      initial.last &&
      raw.activeReview === initial.last &&
      initial.records[initial.last]?.done
    )
      initial.activeReview = raw.activeReview;
    if (
      initial.activeReview &&
      raw.reviewDraft &&
      typeof raw.reviewDraft.text === "string" &&
      raw.reviewDraft.id === initial.activeReview
    )
      initial.reviewDraft = raw.reviewDraft;
  }
  if (!raw?.migrated401) {
    for (const k of ["codelingo-v3-progress", "codelingo-progress"]) {
      const data = read(k);
      if (Array.isArray(data?.state?.completed)) {
        Object.assign(initial, mergeProgress(initial, data));
        if (!raw && typeof data.state.muted === "boolean")
          initial.quiet = data.state.muted;
      }
    }
  }
  initial.migrated401 = true;
  if (!raw && !Object.keys(initial.records).length) initial.last = core[0].id;
  initial.last ??=
    core.find((a) => !initial.records[a.id]?.done)?.id || core[0].id;
  return initial;
}
