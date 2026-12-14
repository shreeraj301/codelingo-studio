import React from "react";
import {
  Folder,
  Lightbulb,
  Plus,
  History,
  Monitor,
  Smartphone,
  RefreshCw,
  ChevronRight,
  BookOpen,
  Download,
  ArrowRight,
  Check,
} from "lucide-react";
import { Editor } from "../catalogue/Editor";
import { Panel } from "../controls";
import { list } from "../curriculum";
import { checkTypes } from "./checkTypes";
const offline = location.protocol === "file:";
const runnerDocument = offline
  ? new TextDecoder().decode(
      Uint8Array.from(atob(globalThis.__embeddedRunner), (c) =>
        c.charCodeAt(0),
      ),
    )
  : null;
function PreviewFrame({ job, report, title }) {
  const frame = React.useRef(null);
  const reportRef = React.useRef(report);
  reportRef.current = report;
  React.useEffect(() => {
    if (!job) return;
    const target = frame.current;
    let sent = false;
    function receive(event) {
      // Each job gets a fresh sandbox. Ignore late replies from previous renders.
      if (
        !target.isConnected ||
        !target.contentWindow ||
        event.source !== target.contentWindow ||
        event.origin !== "null"
      )
        return;
      const data = event.data;
      if (!data || typeof data !== "object") return;
      if (data.ready) {
        if (!sent) target.contentWindow.postMessage(job, "*");
        sent = true;
        return;
      }
      if (data.done) clearTimeout(timeout);
      reportRef.current(data);
    }
    const timeout = setTimeout(() => {
      window.removeEventListener("message", receive);
      target.removeAttribute("srcdoc");
      target.src = "about:blank";
      reportRef.current({
        done: true,
        error: "Run timed out. Check your loops and try again.",
      });
    }, 8000);
    window.addEventListener("message", receive);
    if (offline && runnerDocument) target.srcdoc = runnerDocument;
    else target.src = "/runner.html";
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("message", receive);
    };
  }, [job]);
  return <iframe title={title} sandbox="allow-scripts" ref={frame} />;
}
async function downloadPage(e, t) {
  let n = runnerDocument || (await fetch(`/runner.html`).then((e) => e.text())),
    r = JSON.stringify({ ...e, standalone: true, check: false }).replaceAll(
      `<`,
      `\\u003c`,
    ),
    i =
      `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>` +
      t +
      `</title><style>body{margin:0;background:` +
      (e.dark ? `#191a1b` : `#f4f4ef`) +
      `}iframe{width:100%;height:100dvh;border:none;display:block}</style><iframe title="Project" sandbox="allow-scripts"></iframe><script>const frame=document.querySelector("iframe");window.onmessage=e=>{if(e.source===frame.contentWindow&&e.data?.ready)frame.contentWindow.postMessage(` +
      r +
      `,"*")};frame.srcdoc=` +
      JSON.stringify(n).replaceAll(`<`, `\\u003c`) +
      `;<\/script>`,
    a = URL.createObjectURL(new Blob([i], { type: `text/html` })),
    o = document.createElement(`a`);
  ((o.href = a),
    (o.download = t + `.html`),
    o.click(),
    setTimeout(() => URL.revokeObjectURL(a), 3e3));
}
function openVersions() {
  return (database ??= new Promise((e, t) => {
    let n = indexedDB.open(`codelingo.projects`, 1);
    ((n.onupgradeneeded = () =>
      n.result.createObjectStore(`versions`, { keyPath: `key` })),
      (n.onsuccess = () => e(n.result)),
      (n.onerror = () => t(n.error)));
  }));
}
async function snapshots(e, t, n) {
  let r = (await openVersions()).transaction(
      `versions`,
      t ? `readwrite` : `readonly`,
    ),
    i = r.objectStore(`versions`),
    a = Date.now();
  t && i.put({ key: e + `:` + a, id: e, time: a, code: t, name: n });
  let o = i.getAll(IDBKeyRange.bound(e + `:`, e + `:￿`));
  return new Promise((e, n) => {
    ((o.onsuccess = () => {
      if (t) for (let e of o.result.slice(0, -12)) i.delete(e.key);
    }),
      (r.oncomplete = () => e(o.result.slice(-12).reverse())),
      (r.onabort = () => n(r.error)));
  });
}
let database;
function parseFiles(e, t) {
  let n = JSON.parse(e);
  if (
    !n ||
    typeof n[t] != `string` ||
    Object.keys(n).length > 30 ||
    !Object.entries(n).every(
      ([e, t]) =>
        /^[a-zA-Z][\w-]*\.(tsx?|jsx?|css)$/.test(e) &&
        typeof t == `string` &&
        t.length <= 4e4,
    )
  )
    throw Error(`Invalid project files`);
  return n;
}
function Versions({
  id: e,
  entry: t,
  files: n,
  reset: r,
  session: i,
  change: a,
  toast: o,
}) {
  let [s, c] = React.useState(null),
    [l, u] = React.useState(``),
    [d, f] = React.useState(null),
    [p, m] = React.useState(``);
  async function h(t) {
    try {
      (c(await snapshots(e, t ? JSON.stringify(n) : null, l.trim())), u(``));
    } catch {
      m(`Version history unavailable. Use Download source to keep a copy.`);
    }
  }
  function g() {
    let t = document.createElement(`a`);
    ((t.href = URL.createObjectURL(
      new Blob([JSON.stringify(n, null, 2)], { type: `application/json` }),
    )),
      (t.download = e + `.json`),
      t.click(),
      setTimeout(() => URL.revokeObjectURL(t.href), 1500));
  }
  let _ = [];
  for (let e of i.saved)
    try {
      let t = JSON.parse(e.code);
      for (let [n, r] of Object.entries(t))
        /\.[jt]sx?$/.test(n) && typeof r == `string` && _.push([e.name, n, r]);
    } catch {
      continue;
    }
  return (
    <React.Fragment>
      {d ? (
        <React.Fragment>
          <h3>{`Compare with draft`}</h3>
          {[...new Set([...Object.keys(d), ...Object.keys(n)])].map((e) => (
            <details key={e}>
              <summary>
                {e}
                {` · `}
                {d[e] === n[e] ? `Unchanged` : `Changed`}
              </summary>
              <p>{`Current`}</p>
              <pre>{n[e] ?? `No file`}</pre>
              <p>{`Selected`}</p>
              <pre>{d[e] ?? `No file`}</pre>
            </details>
          ))}
          <p>{`Restoring replaces the files in this draft.`}</p>
          <button onClick={() => f(null)}>{`Back`}</button>
          <button onClick={() => r(d)}>{`Restore`}</button>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <form
            onSubmit={(e) => {
              (e.preventDefault(), h(true));
            }}
          >
            <input
              aria-label="Version name"
              value={l}
              placeholder="Version name"
              onChange={(e) => u(e.target.value)}
              maxLength={50}
            />
            <button>{`Save version`}</button>
            <button
              type="button"
              onClick={() => h(false)}
            >{`Show versions`}</button>
          </form>
          {s?.length === 0 && <p>{`No versions saved yet.`}</p>}
          {s?.map((e) => (
            <div key={e.time}>
              <button onClick={() => f(parseFiles(e.code, t))}>
                {e.name || `Snapshot`}
                {` · `}
                {new Date(e.time).toLocaleString()}
              </button>
            </div>
          ))}
          <p>{`Keep up to 12 versions per activity on this device.`}</p>
          <button onClick={g}>{`Download source`}</button>
          <label>
            {`Compare a saved project`}
            <input
              type="file"
              accept={`.json`}
              onChange={async (e) => {
                try {
                  let n = e.target.files[0];
                  if (!n) return;
                  if (n.size > 15e5) throw Error();
                  f(parseFiles(await n.text(), t));
                } catch {
                  m(`Choose a CodeLingo source file containing ` + t + `.`);
                }
              }}
            />
          </label>
          {_.length > 0 && (
            <details>
              <summary>{`Reuse saved code`}</summary>
              {_.map(([e, t, r], i) => (
                <div key={i}>
                  <button
                    onClick={() => {
                      let e = 1;
                      for (; n[`Saved` + e + t];) e++;
                      let i = `Saved` + e + t;
                      (a({ ...n, [i]: r }), o(`Added ` + i));
                    }}
                  >
                    {e}
                    {` · `}
                    {t}
                  </button>
                </div>
              ))}
            </details>
          )}
          {p && <p role="alert">{p}</p>}
        </React.Fragment>
      )}
    </React.Fragment>
  );
}
const topicNotes = {
  "Values & expressions": `An expression produces a value. Use * for multiplication and / for division. Numbers stay numeric until a string joins the expression.`,
  Decisions: `Compare both sides of each boundary. The ternary operator chooses a value: condition ? yes : no. Use && when both tests must pass.`,
  "Text & functions": `String methods return a new string. trim() removes outer whitespace. split() creates pieces, and join() combines them again.`,
  "Loops & collections": `An array is ordered from index 0. Start with the empty case. Then trace one item and a list with repeated values.`,
  "Objects & arrays": `Use dot notation to read a property. map returns a value per row, filter keeps rows and find returns one match.`,
  "Data pipelines": `Use reduce to carry one result through the list. The starting value determines what an empty list returns.`,
  "State & storage": `Keep a single source of truth. localStorage stores strings. Use JSON.stringify before saving objects and JSON.parse to read them back.`,
  "Async & modules": `An async function returns a promise. await pauses until a result arrives. Check the data fixture in Inputs before requesting it.`,
  "DOM & events": `root is the preview container. querySelector finds its first match. Change textContent to replace its text without parsing HTML.`,
  "Forms & requests": `Read the latest input value inside the handler. preventDefault stops form navigation so the preview can show the result.`,
};
function examCases(e, t) {
  let n = Number(e.title.slice(0, 2)),
    r = (t % 47) + 2,
    i = String(t % 1e4);
  return e.cases.map((e, t) => {
    let a = structuredClone(e);
    if (n === 4) (a.args[0].push(r, -r), (a.want += r));
    else if (n === 5) {
      let e = `S` + i + t;
      ((a.props.code = e), (a.steps[3][2] = ` ` + e + ` `));
    } else if (n === 6) {
      let e = t === 0 ? 0 : r + t;
      ((a.props.stock = e),
        (a.steps[0][2] = String(e)),
        (a.steps[2][2] = a.steps[3][2] = String(Math.max(0, e - 1))),
        (a.steps[5][2] = String(e)));
    } else if (n === 7) {
      let e = a.props.names.map((e) => e + ` ` + i);
      ((a.props.names = e), (a.steps[3][2] = e.at(-1)), (a.steps[5][2] = e[0]));
    } else
      n === 8 && a.data && t !== 2
        ? (a.data.push(50 + r, 49),
          (a.steps[0][2] = String(a.data.filter((e) => e >= 50).length)))
        : n === 9 &&
          ((a.props.items = a.props.items.map((e) => e + ` ` + i)),
          (a.steps[3][2] = a.props.items.at(-1)));
    return a;
  });
}
function previewData(e) {
  try {
    return JSON.parse(localStorage.getItem(`codelingo.preview.` + e)) || {};
  } catch {
    return {};
  }
}
function draftFiles(e, t) {
  try {
    let n = JSON.parse(e);
    if (
      n &&
      typeof n == `object` &&
      Object.values(n).every((e) => typeof e == `string`)
    )
      return { ...t, ...n };
  } catch {}
  return t;
}
function caseSteps(e) {
  return e.args
    ? [JSON.stringify(e.args) + ` → ` + JSON.stringify(e.want)]
    : e.steps.map(([e, t, n]) =>
        e === `click`
          ? `Click ` + t
          : e === `input`
            ? `Enter ` + JSON.stringify(n) + ` in ` + t
            : e === `submit`
              ? `Submit ` + t
              : t + ` · ` + e + ` → ` + JSON.stringify(n),
      );
}
function Value({ text: e }) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return <code>{String(e)}</code>;
  }
  return Array.isArray(t) ? (
    t.length ? (
      <div className="lab-array">
        {t.slice(0, 25).map((e, t) => (
          <code key={t}>
            <small>{t}</small>
            {JSON.stringify(e)}
          </code>
        ))}
        {t.length > 25 && (
          <span>
            {`+`}
            {t.length - 25}
          </span>
        )}
      </div>
    ) : (
      <code>{`[]`}</code>
    )
  ) : (
    <code>{String(e)}</code>
  );
}
function Output({
  tab: e,
  result: t,
  activity: n,
  cases: r,
  step: i,
  setStep: a,
}) {
  let o = t.trace || [];
  if (e === `Tests`)
    return t.checks.length
      ? t.checks.map(({ ok: e, label: t, want: n, got: r }, i) => (
          <details key={i + t + e} open={!e}>
            <summary>
              {e ? `✓` : `×`}
              {` `}
              {t}
            </summary>
            {`Expected `}
            {n}
            <br />
            {`Received `}
            {r}
          </details>
        ))
      : n.lab
        ? `Run the example, then inspect its output.`
        : r.map((e, t) => (
            <details key={t} open={t === 0}>
              <summary>
                {`Case `}
                {t + 1}
              </summary>
              {caseSteps(e).map((e, t) => (
                <div key={t}>{e}</div>
              ))}
            </details>
          ));
  if (e === `DOM`)
    return (
      <pre>
        {t.dom?.join(`
`) || `Waiting for elements.`}
      </pre>
    );
  if (e === `Console`)
    return (
      <pre>
        {t.logs.join(`
`) || `Use console.log() to inspect a value.`}
      </pre>
    );
  if (e === `Problems`) return t.error || `No runtime errors.`;
  if (e === `Trace`)
    return o.length ? (
      <React.Fragment>
        <div className="stepper">
          <button disabled={!i} onClick={() => a(i - 1)}>{`Back`}</button>
          {Math.min(i + 1, o.length)}
          {` of `}
          {o.length}
          <button
            disabled={i >= o.length - 1}
            onClick={() => a(i + 1)}
          >{`Next`}</button>
        </div>
        <pre>{o[Math.min(i, o.length - 1)]}</pre>
      </React.Fragment>
    ) : (
      `Run code with a variable or a state change to see its values.`
    );
  let s = e === `Components` ? t.components : t.variables;
  return (
    <React.Fragment>
      {e === `Components` && (
        <p>
          {t.renders}
          {` preview `}
          {t.renders === 1 ? `update` : `updates`}
        </p>
      )}
      {Object.entries(s).map(([e, t]) => (
        <div key={e} className="lab-entry">
          <span>{e}</span>
          <Value text={t} />
        </div>
      ))}
      {!Object.keys(s).length && `No values recorded yet.`}
    </React.Fragment>
  );
}
function exportProject(e, t, n) {
  downloadPage(e, t.title).catch(() =>
    n(`Export failed. Try again when the preview is available.`),
  );
}
export function Lab({
  activity,
  session,
  patch,
  go,
  attempt,
  retry,
  toast,
  next,
  library,
  finish,
}) {
  let { entry, id, engine, exam, lab } = activity,
    project = !!activity.milestones && !activity.lab,
    starter = {
      [entry]: activity.start,
      ...activity.extra,
      ...(engine !== `logic` && !activity.extra?.[`style.css`]
        ? {
            "style.css": `/* Preview styles */
section {
  border-radius: 14px;
}`,
          }
        : {}),
    },
    [files, setFiles] = React.useState(() =>
      draftFiles(
        retry ? session.reviewDraft?.text : session.drafts[id],
        starter,
      ),
    ),
    [filename, setFilename] = React.useState(entry),
    [revision, setRevision] = React.useState(0),
    [panel, setPanel] = React.useState(``),
    [name, setName] = React.useState(``),
    [tab, setTab] = React.useState(
      engine === `logic`
        ? `Trace`
        : engine === `react`
          ? `Components`
          : `Tests`,
    ),
    [mobile, setMobile] = React.useState(`Code`),
    [narrow, setNarrow] = React.useState(false),
    [job, setJob] = React.useState(null),
    [busy, setBusy] = React.useState(false),
    [result, setResult] = React.useState(emptyResult),
    [step, setStep] = React.useState(0),
    [helped, setHelped] = React.useState(
      retry ? !!session.reviewDraft?.help : !!session.records[id]?.hint,
    ),
    [hint, setHint] = React.useState(0),
    [warning, setWarning] = React.useState(``),
    [pending, setPending] = React.useState(false),
    [passed, setPassed] = React.useState(false),
    [seed, setSeed] = React.useState(() => Math.floor(Math.random() * 9999)),
    [deadline, setDeadline] = React.useState(0),
    [seconds, setSeconds] = React.useState(0),
    [referenceMode, setReferenceMode] = React.useState(false),
    sequence = React.useRef(0),
    storage = React.useRef(null),
    timer = React.useRef(0),
    settled = React.useRef(false);
  storage.current ||= previewData(id);
  let cases = exam ? examCases(activity, seed) : activity.cases,
    tabs = [
      ...(engine === `react` ? [`Components`] : []),
      `Variables`,
      `Trace`,
      ...(engine === `dom` ? [`DOM`] : []),
      `Console`,
      `Problems`,
      ...(lab ? [] : [`Tests`]),
    ],
    payload = (n = false, r = false) => ({
      engine,
      entry,
      files: r ? { ...starter, [entry]: activity.goal } : files,
      cases,
      dark: !!session.dark,
      check: n,
      storage: r ? {} : storage.current,
    });
  async function run(e = false, t = referenceMode) {
    let n = ++sequence.current;
    (clearTimeout(timer.current),
      (settled.current = false),
      setBusy(true),
      setStep(0),
      setResult((t) => ({ ...emptyResult, checks: e ? [] : t.checks })));
    let r = payload(e, t);
    if (Object.keys(r.files).some((e) => /\.tsx?$/.test(e))) {
      setJob(null);
      let t = await checkTypes(r.files);
      if (n !== sequence.current) return;
      if (t.length) {
        (setResult({
          ...emptyResult,
          error: t.join(`
`),
        }),
          setBusy(false),
          setTab(`Problems`),
          setPassed(false),
          e && (setMobile(`Results`), attempt(false, helped, t[0])));
        return;
      }
    }
    setJob({ ...r, runId: n });
  }
  (React.useEffect(() => {
    if (!(!referenceMode && job?.check && busy && job.files === files))
      return (
        (timer.current = setTimeout(() => run(false, referenceMode), 240)),
        () => clearTimeout(timer.current)
      );
  }, [files, session.dark, referenceMode, seed]),
    React.useEffect(() => {
      if (!deadline) return;
      let e = setInterval(() => {
        let e = Math.max(0, Math.ceil((deadline - Date.now()) / 1e3));
        (setSeconds(e), e || (setDeadline(0), run(true)));
      }, 500);
      return () => clearInterval(e);
    }, [deadline, files]));
  function report(e) {
    if (e.storage && !referenceMode && !job.check) {
      storage.current = e.storage;
      try {
        localStorage.setItem(
          `codelingo.preview.` + id,
          JSON.stringify(e.storage),
        );
      } catch {
        toast(`Could not save preview data.`);
      }
    }
    if (
      (setResult((t) => ({
        ...t,
        ...e,
        checks: job.check ? (e.checks ?? t.checks) : t.checks,
      })),
      e.error && (setTab(`Problems`), setPassed(false)),
      e.done &&
        !settled.current &&
        ((settled.current = true), setBusy(false), job.check))
    ) {
      let t = !e.error && !!e.checks?.length && e.checks.every((e) => e.ok);
      setPassed(t);
      let n = e.checks?.find((e) => !e.ok);
      (attempt(
        t,
        helped,
        e.error ||
          (n &&
            n.label +
              `
Expected ` +
              n.want +
              `
Received ` +
              n.got),
      ),
        setDeadline(0),
        setTab(e.error ? `Problems` : `Tests`),
        setMobile(`Results`),
        e.error || (timer.current = setTimeout(() => run(false, false), 350)));
    }
  }
  function saveDraft(e, r = helped) {
    let i = serialize(e);
    patch(
      retry
        ? { activeReview: id, reviewDraft: { id, text: i, help: r } }
        : { drafts: { ...session.drafts, [id]: i } },
    );
  }
  function change(e) {
    (sequence.current++,
      setReferenceMode(false),
      setPassed(false),
      setResult(emptyResult),
      setJob(null),
      setBusy(false),
      setFiles(e),
      saveDraft(e));
  }
  function restore(e) {
    ((storage.current = {}),
      change(e),
      setFilename(entry),
      setRevision((e) => e + 1),
      setPanel(``),
      setMobile(`Code`));
  }
  function markHelp() {
    helped ||
      lab ||
      passed ||
      (setHelped(true),
      retry
        ? saveDraft(files, true)
        : patch({
            records: {
              ...session.records,
              [id]: { ...session.records[id], hint: true },
            },
          }));
  }
  function primary() {
    lab
      ? (setName(activity.title + ` ` + (session.saved.length + 1)),
        setPanel(`Save copy`))
      : passed
        ? next
          ? go(next)
          : finish()
        : (setReferenceMode(false), run(true, false));
  }
  let close = () => setPanel(``),
    followUp = exam
      ? list.find(
          (t) =>
            t.title === revisionTopics[Number(activity.title.slice(0, 2)) - 4],
        )
      : null,
    checks = result.checks,
    passedCount = checks.filter((e) => e.ok).length,
    firstCase = cases[0],
    toggleReference = project ? (
      <button
        aria-pressed={referenceMode}
        onClick={() => {
          (referenceMode || markHelp(),
            setReferenceMode(!referenceMode),
            setMobile(`Preview`));
        }}
      >
        {referenceMode ? `My work` : `Reference`}
      </button>
    ) : null;
  return (
    <main className="workspace cat lab" data-mobile={mobile}>
      <div className="headline">
        <h1>
          {retry ? `Review · ` : ``}
          {activity.title}
        </h1>
        {exam ? (
          <button
            className="cat-hint"
            onClick={() => {
              deadline
                ? setDeadline(0)
                : (setSeconds(900), setDeadline(Date.now() + 9e5));
            }}
          >
            {deadline
              ? Math.floor(seconds / 60) +
                `:` +
                String(seconds % 60).padStart(2, `0`) +
                ` · Stop`
              : `Time trial · 15m`}
          </button>
        ) : lab ? (
          <button className="cat-hint" onClick={library}>
            <Folder />
            {`Saved`}
          </button>
        ) : (
          <button
            className="cat-hint"
            onClick={() => {
              (markHelp(), setPanel(`Hint`));
            }}
          >
            <Lightbulb />
            {`Hint`}
          </button>
        )}
      </div>
      <p className="cat-task">{activity.task}</p>
      <div className="cat-mobile">
        {[`Code`, `Preview`, `Results`].map((e) => (
          <button
            key={e}
            aria-pressed={mobile === e}
            onClick={() => setMobile(e)}
          >
            {e}
          </button>
        ))}
      </div>
      <div className="cat-frame">
        <div className="cat-left">
          <div className="cat-source">
            <div className="lab-files">
              {Object.keys(files).map((e) => (
                <button
                  key={e}
                  aria-pressed={e === filename}
                  onClick={() => setFilename(e)}
                >
                  {e}
                </button>
              ))}
              <button
                aria-label="New file"
                onClick={() => {
                  (setName(``), setPanel(`New file`));
                }}
              >
                <Plus />
              </button>
              <button
                className="versions"
                aria-label="Versions"
                onClick={() => setPanel(`Versions`)}
              >
                <History />
              </button>
            </div>
            <Editor
              key={filename + revision}
              check={lab ? void 0 : primary}
              filename={filename}
              initial={files[filename]}
              change={(e) => change({ ...files, [filename]: e })}
              busy={busy}
              run={() => {
                busy
                  ? (sequence.current++, setJob(null), setBusy(false))
                  : run();
              }}
              reset={() => setPanel(`Reset code`)}
            />
          </div>
          <div className="cat-results">
            <div className="cat-tabs">
              {tabs.map((e) => (
                <button
                  key={e}
                  aria-pressed={tab === e}
                  onClick={() => setTab(e)}
                >
                  {e}
                  {e === `Problems` && result.error ? ` · 1` : ``}
                </button>
              ))}
            </div>
            <div className="cat-output">
              <Output
                result={result}
                tab={tab}
                activity={activity}
                cases={cases}
                step={step}
                setStep={setStep}
              />
            </div>
          </div>
        </div>
        <div className="cat-preview">
          <div className="cat-bar">
            <strong>
              <b className="cat-dot" data-error={!!result.error} />
              {referenceMode ? `Reference` : `Preview`}
            </strong>
            <div>
              {toggleReference}
              <button
                aria-label="Toggle preview width"
                aria-pressed={narrow}
                onClick={() => setNarrow(!narrow)}
              >
                {narrow ? <Monitor /> : <Smartphone />}
              </button>
              <button aria-label="Restart preview" onClick={() => run()}>
                <RefreshCw />
              </button>
            </div>
          </div>
          <div className={`lab-window` + (narrow ? ` narrow` : ``)}>
            {job ? (
              <PreviewFrame
                key={job.runId}
                job={job}
                title="Live result"
                report={report}
              />
            ) : (
              <span>{busy ? `Running…` : `Preview paused`}</span>
            )}
          </div>
          <div className="cat-summary">
            <span>
              {busy
                ? job?.check
                  ? `Checking…`
                  : `Running…`
                : result.error
                  ? `Check Problems`
                  : referenceMode
                    ? `Reference view`
                    : engine === `logic`
                      ? cases.length + ` examples`
                      : activity.kind}
            </span>
            <button onClick={() => setPanel(`Inputs`)}>
              {`View data `}
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <div className="cat-bottom">
        <div>
          <button
            onClick={() =>
              setPanel(
                project
                  ? `Project brief`
                  : exam
                    ? `Assessment`
                    : `Lesson notes`,
              )
            }
          >
            <BookOpen />
            {project ? `Brief` : exam ? `Rules` : `Notes`}
          </button>
          {!exam && (
            <button onClick={() => exportProject(payload(), activity, toast)}>
              <Download />
              {`Export`}
            </button>
          )}
          {exam && (
            <button
              onClick={() => {
                setPanel(`New set`);
              }}
            >{`New set`}</button>
          )}
        </div>
        <button
          className="cat-check"
          disabled={busy && job?.check}
          onClick={primary}
        >
          {lab
            ? `Save copy`
            : passed
              ? next
                ? `Next activity`
                : `Finish`
              : exam
                ? `Submit`
                : `Check answer`}
          <ArrowRight />
        </button>
      </div>
      <div className="cat-feedback" role="status">
        {result.error ||
          (passed
            ? `` + passedCount + ` checks passed`
            : checks.length
              ? passedCount + ` of ` + checks.length + ` passed`
              : ``)}
        {followUp && !passed && checks.length > 0 && (
          <button onClick={() => go(followUp)}>
            {`Review `}
            {followUp.title}
          </button>
        )}
      </div>
      {panel && (
        <Panel title={panel} kind={`cat-dialog`} close={close}>
          <div className="cat-body">
            {panel === `Versions` && (
              <Versions
                id={id}
                entry={entry}
                files={files}
                reset={restore}
                session={session}
                change={change}
                toast={toast}
              />
            )}
            {panel === `New set` && (
              <React.Fragment>
                <p>{`Replace this attempt with a fresh dataset?`}</p>
                <button onClick={close}>{`Cancel`}</button>
                <button
                  onClick={() => {
                    (setDeadline(0), setSeed(seed + 1), restore(starter));
                  }}
                >{`Start again`}</button>
              </React.Fragment>
            )}
            {panel === `Reset code` && (
              <React.Fragment>
                <p>{`Replace all files with the starting point?`}</p>
                <button onClick={close}>{`Cancel`}</button>
                <button onClick={() => restore(starter)}>{`Reset`}</button>
              </React.Fragment>
            )}
            {panel === `Lesson notes` && (
              <React.Fragment>
                <p>{topicNotes[activity.group] || activity.why}</p>
                <h3>{`Predict the result`}</h3>
                <pre>
                  {JSON.stringify(
                    firstCase.args ?? firstCase.props ?? firstCase.data,
                    null,
                    2,
                  )}
                </pre>
                <input
                  aria-label="Prediction"
                  placeholder="What should happen?"
                  value={warning}
                  onChange={(e) => setWarning(e.target.value)}
                />
                <button
                  onClick={() => setPending(true)}
                >{`Compare prediction`}</button>
                {pending && (
                  <pre>
                    {caseSteps(firstCase).join(`
`)}
                  </pre>
                )}
                <p>{`Use View data to inspect inputs. Changes run automatically. Switching files keeps your edits.`}</p>
              </React.Fragment>
            )}
            {panel === `Project brief` && (
              <React.Fragment>
                <p>{activity.task}</p>
                {activity.milestones.map((e, t) => (
                  <p key={e}>
                    {t + 1}
                    {`. `}
                    {e}
                  </p>
                ))}
                <p>{`Check the full and phone previews. Keep all controls reachable with a keyboard and avoid horizontal scrolling.`}</p>
                <p>{activity.why}</p>
                {passed && (
                  <p>
                    <Check />
                    {` Ready for review`}
                  </p>
                )}
              </React.Fragment>
            )}
            {panel === `Assessment` && (
              <p>{`Work independently with the supplied inputs. Submit for a breakdown of each check. The optional time trial submits after 15 minutes. New set resets the draft.`}</p>
            )}
            {panel === `Hint` && (
              <React.Fragment>
                <p>{topicNotes[activity.group] || activity.why}</p>
                {hint >= 1 && (
                  <React.Fragment>
                    <p>{`Walk through this case one step at a time.`}</p>
                    <pre>
                      {caseSteps(cases.at(-1)).join(`
`)}
                    </pre>
                  </React.Fragment>
                )}
                {hint === 2 ? (
                  <pre>{activity.goal}</pre>
                ) : (
                  <button onClick={() => setHint(hint + 1)}>
                    {hint ? `Show solution` : `Next hint`}
                  </button>
                )}
              </React.Fragment>
            )}
            {panel === `Inputs` &&
              cases.map((e, t) => (
                <div key={t}>
                  <h3>
                    {`Case `}
                    {t + 1}
                  </h3>
                  <pre>
                    {JSON.stringify(
                      e.args ?? {
                        props: e.props,
                        data: e.data,
                        offline: e.fail,
                      },
                      null,
                      2,
                    )}
                  </pre>
                  {caseSteps(e).map((e, t) => (
                    <p key={t}>{e}</p>
                  ))}
                </div>
              ))}
            {[`Save copy`, `New file`].includes(panel) && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let r = name.trim();
                  if (r) {
                    if (panel === `New file`) {
                      if (
                        !/^[A-Za-z][\w-]*\.(js|jsx|tsx|ts)$/.test(r) ||
                        files[r] != null
                      ) {
                        toast(`Use a unique .js, .jsx, .ts or .tsx filename.`);
                        return;
                      }
                      (change({ ...files, [r]: `` }), setFilename(r));
                    } else
                      (patch({
                        saved: [
                          { name: r, code: serialize(files), id },
                          ...session.saved,
                        ],
                      }),
                        toast(`Saved to Playground`));
                    close();
                  }
                }}
              >
                <input
                  aria-label={panel === `New file` ? `File name` : `Copy name`}
                  placeholder={panel === `New file` ? `Card.jsx` : `Name`}
                  value={name}
                  maxLength={48}
                  onChange={(e) => setName(e.target.value)}
                />
                <button type="submit">
                  {panel === `New file` ? `Create file` : `Save copy`}
                </button>
              </form>
            )}
          </div>
        </Panel>
      )}
    </main>
  );
}
const emptyResult = {
    logs: [],
    trace: [],
    variables: {},
    components: {},
    checks: [],
    renders: 0,
  },
  serialize = (e) => JSON.stringify(e),
  revisionTopics = [
    `Count active tasks`,
    `Submit a name`,
    `Keep a draft`,
    `Pick a row`,
    `Request a count`,
    `Switch screens`,
  ];
