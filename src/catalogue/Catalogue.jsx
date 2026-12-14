import React, { Fragment } from "react";
import {
  Atom,
  RefreshCw,
  Search,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
  FolderOpen,
  Lightbulb,
  BookOpen,
  Copy,
} from "lucide-react";
import { catalogue, hints } from "../curriculum/catalogue";
import { projects, categories, filterProjects } from "./data";
import { Modal } from "../components/controls";
import { ProjectList } from "./ReactExample";
import example from "./ReactExample.jsx?raw";
import { Print } from "./Print";
import { Editor } from "./Editor";
import { useCatalogue } from "./useCatalogue";
export function Catalogue({
  activity,
  session,
  patch,
  go,
  attempt,
  retry,
  toast,
  library,
}) {
  const { mode, id, lab } = activity;
  const [code, setCode] = React.useState(
    (retry ? session.reviewDraft?.text : session.drafts[id]) ?? activity.start,
  );
  const [category, setCategory] = React.useState(
    mode === 1 || lab ? "All" : "Homes",
  );
  const [query, setQuery] = React.useState(mode === 2 ? "studio" : "");
  const [tab, setTab] = React.useState("Trace");
  const [dialog, setDialog] = React.useState("");
  const [hint, setHint] = React.useState(0);
  const [revision, setRevision] = React.useState(0);
  const [mobile, setMobile] = React.useState("Code");
  const [copyName, setCopyName] = React.useState(
    "Catalogue " + (session.saved.length + 1),
  );
  const [helped, setHelped] = React.useState(
    retry ? !!session.reviewDraft?.help : !!session.records[id]?.hint,
  );
  const [passed, setPassed] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const [tracing, setTracing] = React.useState(false);
  const [prediction, setPrediction] = React.useState(0);
  const { result, busy, checking, run, stop } = useCatalogue({
    code,
    category,
    query,
    learn: mode === 0,
    finish: (outcome) => {
      const success =
        !!outcome.checks.length &&
        outcome.checks.every((check) => check.ok) &&
        !outcome.error;
      setPassed(success);
      attempt(success, helped);
      setTab("Tests");
      setMobile("Results");
    },
  });
  const visible = result.ids.map((projectId) =>
    projects.find((project) => project.id === projectId),
  );
  const persist = (text, usedHelp = helped) => {
    patch(
      retry
        ? {
            reviewDraft: {
              id,
              text,
              help: usedHelp,
            },
            activeReview: id,
          }
        : {
            drafts: {
              ...session.drafts,
              [id]: text,
            },
          },
    );
  };
  const edit = (text) => {
    setCode(text);
    persist(text);
    setPassed(false);
  };
  const showHint = (level) => {
    setHint(level);
    setHelped(true);
    retry
      ? persist(code, true)
      : patch({
          records: {
            ...session.records,
            [id]: {
              ...session.records[id],
              hint: true,
            },
          },
        });
  };
  const close = () => setDialog("");
  const openHint = () => {
    setDialog("Hint");
    hint || showHint(1);
  };
  const selectTab = (name) => {
    setTab(name);
    setMobile("Results");
  };
  const correct = result.checks.filter((check) => check.ok).length;
  const actions = ["Try practice", "Debug filter", "Remix", "Save copy"];
  const current = projects[index];
  const submit = () => {
    lab
      ? setDialog("Save copy")
      : passed
        ? go(catalogue[mode + 1], false, mode === 2 ? code : undefined)
        : run(true);
  };
  const expected = filterProjects(projects, category, query);
  const preview = (
    <div className="cat-preview">
      <div className="cat-bar">
        <strong>
          <b className="cat-dot" data-error={!!result.error} />
          Preview
        </strong>
        <div>
          <button
            onClick={() => {
              lab || passed || helped || showHint(1);
              setDialog("React version");
            }}
          >
            <Atom />
            React
          </button>
          <button
            aria-label="Reset preview"
            onClick={() => {
              setCategory("All");
              setQuery("");
              setTracing(false);
              setIndex(0);
              run(false, "All", "");
            }}
          >
            <RefreshCw />
          </button>
        </div>
      </div>
      <div className="cat-stage">
        <div className="cat-sheet">
          <div className="cat-heading">
            <strong>Studio Index</strong>
            <span>
              {visible.length}
              {" / "}
              {projects.length}
            </span>
          </div>
          {mode !== 0 && (
            <label className="cat-search">
              <Search />
              <input
                aria-label="Search projects"
                placeholder="Search projects"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          )}
          <div className="cat-filters">
            {categories.map((option) => (
              <button
                key={option}
                aria-pressed={category === option}
                onClick={() => setCategory(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="cat-tiles">
            {visible.map((project, position) => (
              <button
                key={project.id + "-" + position}
                aria-label={"Trace " + project.name}
                title={"Trace " + project.name}
                onClick={() => {
                  setIndex(project.id - 1);
                  setTracing(true);
                  selectTab("Trace");
                }}
                className={
                  tab === "Trace" && index === project.id - 1 && tracing
                    ? "traced"
                    : ""
                }
              >
                <Print id={project.id} />
                <strong>{project.name}</strong>
                <span>{project.city}</span>
              </button>
            ))}
          </div>
          {!visible.length && (
            <div className="cat-empty">
              {result.error
                ? "Fix the code to update the preview."
                : busy
                  ? "Running\u2026"
                  : "No projects found"}
            </div>
          )}
        </div>
      </div>
      <div className="cat-summary">
        {result.error
          ? "Preview paused"
          : lab
            ? visible.length + " displayed"
            : visible.length +
              " displayed \xB7 " +
              expected.length +
              " expected"}
        <button onClick={() => setDialog("Projects")}>
          {"View data "}
          <ArrowUpRight />
        </button>
      </div>
    </div>
  );
  const trace = (
    <div className="cat-trace">
      <div className="cat-track">
        {projects.map((project, position) => (
          <button
            key={project.id}
            aria-label={"Inspect " + project.name}
            aria-pressed={position === index}
            className={result.ids.includes(project.id) ? "kept" : "skipped"}
            onClick={() => {
              setIndex(position);
              setTracing(true);
            }}
          >
            {position + 1}
          </button>
        ))}
        <button
          aria-label="Next project"
          onClick={() => {
            setIndex((index + 1) % projects.length);
            setTracing(true);
          }}
        >
          <ChevronRight />
        </button>
      </div>
      <div className="cat-pair">
        <span>
          {"projects["}
          {index}
          {"]"}
        </span>
        <b>{current.name}</b>
      </div>
      <div className="cat-pair">
        <span>{"type / category"}</span>
        <b>
          {current.type}
          {" / "}
          {category}
        </b>
      </div>
      <div className="cat-pair">
        <span>Result</span>
        <b>
          {result.ids.includes(current.id) ? "Kept" : "Removed"}
          {!lab &&
          expected.some((project) => project.id === current.id) !==
            result.ids.includes(current.id)
            ? " \xB7 unexpected"
            : ""}
        </b>
      </div>
    </div>
  );
  const results = (
    <div className="cat-results">
      <div className="cat-tabs">
        {["Trace", "Variables", "Console", ...(lab ? [] : ["Tests"])].map(
          (name) => (
            <button
              key={name}
              onClick={() => selectTab(name)}
              aria-pressed={tab === name}
            >
              {name}
              {name === "Console" && result.logs.length
                ? " (" + result.logs.length + ")"
                : ""}
            </button>
          ),
        )}
      </div>
      <div key={tab} className="cat-output" aria-live="polite">
        {result.error ? (
          <p role="alert">{result.error}</p>
        ) : tab === "Trace" ? (
          trace
        ) : tab === "Variables" ? (
          <Fragment>
            {Object.entries({
              category,
              query,
              "projects.length": projects.length,
              "result.length": result.ids.length,
              "result IDs": result.ids,
            }).map(([label, value]) => (
              <div key={label} className="cat-pair">
                <span>{label}</span>
                <b>{JSON.stringify(value)}</b>
              </div>
            ))}
          </Fragment>
        ) : tab === "Console" ? (
          <pre>
            {result.logs.join("\n") ||
              "Use console.log(p) inside the filter to inspect a project."}
          </pre>
        ) : result.checks.length ? (
          [...result.checks]
            .sort((first, second) => Number(first.ok) - Number(second.ok))
            .map((check, position) => (
              <details
                key={check.label + String(check.ok)}
                open={!check.ok && position === 0}
              >
                <summary>
                  {check.ok ? "\u2713" : "\xD7"} {check.label}
                </summary>
                <b>Expected</b> {check.want}
                <br />
                <b>Received</b> {check.got}
              </details>
            ))
        ) : (
          <p>Check your answer to run all cases.</p>
        )}
      </div>
    </div>
  );
  return (
    <main className="workspace cat" data-mobile={mobile}>
      <div className="headline">
        <h1>
          {retry ? "Review \xB7 " : ""}
          {activity.title}
        </h1>
        <button className="cat-hint" onClick={lab ? library : openHint}>
          {lab ? <FolderOpen /> : <Lightbulb />}
          {lab ? "Saved" : "Hint"}
        </button>
      </div>
      <p className="cat-task">{activity.task}</p>
      <div className="cat-mobile">
        {["Code", "Preview", "Results"].map((pane) => (
          <button
            key={pane}
            aria-pressed={pane === mobile}
            onClick={() => setMobile(pane)}
          >
            {pane}
          </button>
        ))}
      </div>
      <div className="cat-frame">
        <div className="cat-left">
          <div className="cat-source">
            <Editor
              key={revision}
              initial={code}
              change={edit}
              run={() => (busy ? stop() : run(false))}
              busy={busy}
              reset={() => setDialog("Reset code")}
            />
          </div>
          {results}
        </div>
        {preview}
      </div>
      <div className="cat-bottom">
        <div>
          <button onClick={() => setDialog("Lesson notes")}>
            <BookOpen />
            Lesson notes
          </button>
          {!lab && (
            <button onClick={() => go(catalogue[3], false, code)}>
              <Copy />
              Remix
            </button>
          )}
          {lab && <button onClick={() => go(catalogue[0])}>Learn</button>}
        </div>
        <button className="cat-check" onClick={submit} disabled={checking}>
          {lab || passed ? actions[mode] : "Check answer"}
          <ArrowRight />
        </button>
      </div>
      <div className="cat-feedback" role="status">
        {result.error
          ? result.error
          : passed
            ? (helped ? "Solved with help. " : "Correct. ") + activity.why
            : result.checks.length
              ? correct +
                " of " +
                result.checks.length +
                " passed. " +
                (result.checks.find((check) => !check.ok)?.label ?? "") +
                " failed."
              : ""}
      </div>
      {dialog && (
        <Modal
          kind={"cat-dialog" + (dialog === "React version" ? " cat-react" : "")}
          title={dialog}
          close={close}
        >
          <div className="cat-body">
            {dialog === "Projects" && (
              <pre>{JSON.stringify(projects, null, 2)}</pre>
            )}
            {dialog === "React version" && (
              <Fragment>
                <p>
                  Change the category or type a name. React stores the two
                  inputs as state and derives the matching projects on each
                  render.
                </p>
                <div className="cat-compare">
                  <pre>{example}</pre>
                  <ProjectList projects={projects} types={categories} />
                </div>
              </Fragment>
            )}
            {dialog === "Lesson notes" && (
              <Fragment>
                <h3>Keep a subset of an array</h3>
                <p>
                  filter calls your function once per item. Return true to keep
                  it. The original collection stays intact.
                </p>
                <pre>
                  {
                    "const sizes = [8, 12, 16, 24]\nconst large = sizes.filter(n => n > 12)"
                  }
                </pre>
                <p>How many values are in large?</p>
                {[1, 2, 3].map((answer) => (
                  <button
                    key={answer}
                    aria-pressed={prediction === answer}
                    onClick={() => setPrediction(answer)}
                  >
                    {answer}
                  </button>
                ))}
                {prediction > 0 && (
                  <p role="status">
                    {prediction === 2
                      ? "Correct. Only 16 and 24 are greater than 12."
                      : "Try again. The value 12 is equal to the limit."}
                  </p>
                )}
                <p>
                  {
                    "In this catalogue, compare p.type with category. Use Trace to inspect which rows your function returned."
                  }
                </p>
                {mode > 0 && (
                  <p>
                    {
                      "Use trim() to remove outer spaces and toLowerCase() to compare text consistently. includes() checks whether one string contains another."
                    }
                  </p>
                )}
              </Fragment>
            )}
            {dialog === "Hint" && (
              <Fragment>
                {hints[mode].slice(0, hint).map((tip) => (
                  <p key={tip}>{tip}</p>
                ))}
                {hint === 4 ? (
                  <pre>{activity.goal}</pre>
                ) : (
                  <button onClick={() => showHint(hint + 1)}>
                    {hint === 3 ? "Reveal solution" : "Next hint"}
                  </button>
                )}
              </Fragment>
            )}
            {dialog === "Reset code" && (
              <Fragment>
                <p>Replace this draft with the starter code?</p>
                <button onClick={close}>Cancel</button>
                <button
                  onClick={() => {
                    edit(activity.start);
                    setRevision(revision + 1);
                    close();
                  }}
                >
                  Reset
                </button>
              </Fragment>
            )}
            {dialog === "Save copy" && (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!copyName.trim()) return;
                  patch({
                    saved: [
                      {
                        id,
                        name: copyName.trim(),
                        code,
                      },
                      ...session.saved,
                    ],
                  });
                  close();
                  toast("Saved to Playground");
                  setCopyName("Catalogue " + (session.saved.length + 2));
                }}
              >
                <input
                  aria-label="Copy name"
                  maxLength={60}
                  value={copyName}
                  onChange={(event) => setCopyName(event.target.value)}
                />
                <button disabled={!copyName.trim()}>Save copy</button>
              </form>
            )}
          </div>
        </Modal>
      )}
    </main>
  );
}
