import { Diagram } from "./Diagram";
import { Sliders, Brief, notes } from "./teach";
import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  CornerDownLeft,
  Undo2,
  Redo2,
  Copy,
  Code2,
  RotateCcw,
  GripVertical,
  BookOpen,
  Monitor,
  Smartphone,
  Maximize2,
  Lightbulb,
  ChevronRight,
  Save,
  Folder,
  TriangleAlert,
  Scan,
} from "lucide-react";
import { Modal, Tool, Menu } from "../components/controls";
import { list } from "../curriculum";
import {
  styleOf,
  cssText,
  grade,
  markup,
  choices,
  put,
  options,
  table,
  compare,
  output,
} from "../engine";
import { Scene } from "./scene";
const quiz = [
  [
    "Which part changes the label?",
    ["Opening tag", "Text between tags"],
    1,
    "The tag describes the control. Its content supplies the name.",
  ],
  [
    "Which element takes you to another page?",
    ["Link", "Button"],
    0,
    "A link includes the destination in href.",
  ],
  [
    "What is the horizontal padding on each side here?",
    ["8px", "16px"],
    1,
    "The second shorthand value sets both sides.",
  ],
  [
    "What happens to unitless line height when type grows?",
    ["It stays fixed", "It grows too"],
    1,
    "The ratio multiplies the new font size.",
  ],
  [
    "Which way does a column run here?",
    ["Down", "Across"],
    0,
    "In this writing mode a column follows the vertical axis.",
  ],
  [
    "If the gap grows by 8px, what shrinks?",
    ["Fixed track", "Flexible track"],
    1,
    "The fixed track remains 80px.",
  ],
  [
    "What does py-2 change?",
    ["Vertical padding", "Horizontal padding"],
    0,
    "The y axis runs from top to bottom.",
  ],
  [
    "At 768px which size applies?",
    ["text-base", "text-xl"],
    1,
    "The md breakpoint includes 768px.",
  ],
  [
    "Does hover also guarantee keyboard feedback?",
    ["No", "Yes"],
    0,
    "Keyboard users need a focus state.",
  ],
  [
    "Does 5 pass seats >= 5?",
    ["Yes", "No"],
    0,
    "The equals sign includes the exact threshold.",
  ],
];
const titles = {
  HTML: "index.html",
  CSS: "style.css",
  Tailwind: "styles.html",
  Logic: "availability.js",
};
const pretty = (x, s) =>
  x.kind === "CSS"
    ? s.replace(/;\s*(?=\S)/g, ";\n")
    : x.kind === "HTML"
      ? s.replace(/>\s*</g, ">\n<")
      : s;
function highlight(code) {
  return code
    .split(
      /(<\/?[\w-]+|\/?>|"[^"]*"|[\w-]+(?=:)|#[\da-f]+|\b\d+(?:px|rem|fr|%)?|\bseats\b)/gi,
    )
    .map((s, i) => (
      <span
        key={i}
        className={
          s.startsWith("<") || s.endsWith(">")
            ? "violet"
            : /^["#0-9]/.test(s)
              ? "teal"
              : i % 2
                ? "blue"
                : ""
        }
      >
        {s}
      </span>
    ));
}
const desc = {
  HTML: "Use paired HTML tags. Inputs have no closing tag.",
  CSS: "Edit declarations for the selected element. End each with a semicolon.",
  Logic: "Compare seats to a whole number with <, >, <=, >=, === or !==.",
  Tailwind: "Separate utilities with spaces. Use md: for 768px and above.",
};
const labels = {
  padding: "Padding",
  "font-size": "Size",
  "border-radius": "Radius",
  "font-weight": "Weight",
  "background-color": "Fill",
  color: "Text",
  display: "Layout",
  "align-items": "Align",
  "justify-content": "Distribute",
  gap: "Gap",
  "flex-direction": "Direction",
  "grid-template-columns": "Columns",
};
function Editor({ x, line, edit, area }) {
  const pre = useRef();
  const prefix =
    x.kind === "CSS"
      ? "." + x.scene + " {"
      : x.kind === "Tailwind"
        ? "<" + (x.scene === "action" ? "button" : "div") + ' class="'
        : x.kind === "Logic"
          ? "if ("
          : "";
  const suffix =
    x.kind === "CSS"
      ? "}"
      : x.kind === "Tailwind"
        ? '"> … </' + (x.scene === "action" ? "button" : "div") + ">"
        : x.kind === "Logic"
          ? ') { show("' +
            output(x, "seats >= 0", 1) +
            '") }\nelse { show("' +
            output(x, "seats < 0", 1) +
            '") }'
          : "";
  const lines = line.split("\n");
  return (
    <div className="source">
      {prefix && <div className="codewrap">{highlight(prefix)}</div>}
      <div className="entry">
        <div aria-hidden="true" className="nums">
          {lines.map((s, i) => (
            <div key={i}>
              <i>{i + 1}</i>
              {s || " "}
            </div>
          ))}
        </div>
        <div className="writebox">
          <pre ref={pre} aria-hidden="true">
            {highlight(line)}
            {"\n"}
          </pre>
          <textarea
            ref={area}
            aria-label="Edit code"
            value={line}
            onChange={(e) => edit(e.target.value)}
            maxLength={1800}
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            onKeyDown={(e) => {
              if (e.key === "Escape") e.target.blur();
            }}
          />
        </div>
      </div>
      {suffix && <div className="codewrap">{highlight(suffix)}</div>}
    </div>
  );
}
function Inspector({ x, line, edit, area, wide, state, mode, setMode }) {
  const html = x.kind === "HTML",
    logic = x.kind === "Logic",
    tokens = choices(x);
  const [filter, find] = useState("");
  const { style } = styleOf(x, line, wide, state);
  const parts = line.split(/(<[^>]+>)/).filter(Boolean);
  const click = (t) => {
    if (html) {
      const a = area.current,
        p = a.selectionStart,
        end = a.selectionEnd;
      edit(line.slice(0, p) + t + line.slice(end));
      requestAnimationFrame(() => {
        a.focus();
        a.setSelectionRange(p + t.length, p + t.length);
      });
    } else edit(put(x, line, t));
  };
  const tabs = html
    ? ["Content", "Elements"]
    : logic
      ? ["Test cases", "Operators"]
      : ["Design", "CSS", "Tailwind"];
  const current = tabs.includes(mode) ? mode : tabs[0];
  const util = Object.entries(table)
    .filter(([, v]) =>
      Object.entries(v).every(
        ([k, val]) =>
          style[k] === val ||
          (val.endsWith("rem") && style[k] === parseFloat(val) * 16 + "px"),
      ),
    )
    .map(([t]) => t);
  const pool = options.filter((t) => t.includes(filter));
  return (
    <div className="inspector">
      <div className="subtabs">
        {tabs.map((t) => (
          <button
            key={t}
            aria-pressed={t === current}
            onClick={() => setMode(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="inners">
        {current === "Content" && (
          <>
            {parts.map((t, i) =>
              t.startsWith("<") || (!t.trim() && t !== " ") ? null : (
                <label className="field" key={i}>
                  <span>
                    {(parts[i - 1] || "Text").match(/\w+/)?.[0] || "Text"}
                  </span>
                  <input
                    aria-label={"Text " + i}
                    value={t === " " ? "" : t}
                    onChange={(e) =>
                      edit(
                        parts
                          .map((v, n) => (i === n ? e.target.value || " " : v))
                          .join(""),
                      )
                    }
                  />
                </label>
              ),
            )}
            {!parts.some((t) => !t.startsWith("<") && t.trim()) && (
              <p>Enter text between the tags in the editor.</p>
            )}
          </>
        )}
        {current === "Elements" && (
          <div className="pills">
            {[
              ...new Set([
                ...tokens,
                '<a href="/">',
                "</a>",
                "<label>",
                "</label>",
                "<input>",
                "<form>",
                "</form>",
                "<li>",
                "</li>",
                "<ul>",
                "</ul>",
                "<ol>",
                "</ol>",
                "<nav>",
                "</nav>",
                "<article>",
                "</article>",
              ]),
            ].map((t) => (
              <button key={t} onClick={() => click(t)}>
                {t}
              </button>
            ))}
          </div>
        )}
        {current === "Operators" && (
          <div className="pills">
            {["<", "<=", ">", ">=", "===", "!=="].map((t) => (
              <button
                key={t}
                onClick={() =>
                  edit("seats " + t + " " + (line.match(/\d+/)?.[0] || 3))
                }
              >
                {t}
              </button>
            ))}
            <input
              aria-label="Threshold"
              type="number"
              min={0}
              max={100}
              value={line.match(/\d+/)?.[0] || 0}
              onChange={(e) =>
                edit(
                  "seats " +
                    (line.match(/[<>=!]+/)?.[0] || "<") +
                    " " +
                    e.target.value,
                )
              }
            />
          </div>
        )}
        {current === "Test cases" && (
          <div className="cases">
            {[0, 1, 2, 3, 4, 12].map((n) => (
              <span key={n}>
                {n} → {String(compare(line, n) ?? "?")}
              </span>
            ))}
          </div>
        )}
        {current === "CSS" && (
          <>
            <pre>{cssText(style) || "No active declarations"}</pre>
            {x.kind === "CSS" && (
              <div className="pills">
                {tokens.map((t) => (
                  <button key={t} onClick={() => click(t)}>
                    {t}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
        {current === "Tailwind" &&
          (x.kind === "Tailwind" ? (
            <>
              <input
                className="filter"
                aria-label="Filter utilities"
                placeholder="Find a utility"
                value={filter}
                onChange={(e) => find(e.target.value)}
              />
              <div className="pills">
                {(filter
                  ? options.filter((t) => t.includes(filter))
                  : pool
                ).map((t) => (
                  <button
                    key={t}
                    aria-pressed={line.split(/\s+/).includes(t)}
                    onClick={() => click(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <pre>
                {util.join(" ") || "No exact utility match in this set."}
              </pre>
              <p>Matching properties only. Custom values may need CSS.</p>
            </>
          ))}
        {current === "Design" && (
          <>
            <Sliders {...{ x, line, edit, style }} />
            {Object.entries(style)
              .filter(
                ([k, v]) =>
                  !(
                    x.kind === "Tailwind" &&
                    k.startsWith("padding-") &&
                    line.split(/\s+/).some((t) => /^p[xy]-/.test(t))
                  ) &&
                  !(
                    [
                      "padding",
                      "gap",
                      "font-size",
                      "border-radius",
                      "margin-top",
                    ].includes(k) &&
                    x.kind === "CSS" &&
                    /^\d+px$/.test(v)
                  ),
              )
              .map(([k, v]) => (
                <div key={k} className="field">
                  <span>{labels[k] || k}</span>
                  {/^#[0-9a-f]+$/i.test(v) && <i style={{ background: v }} />}
                  <code>{v}</code>
                </div>
              ))}
            {x.kind === "CSS" && (
              <div className="pills">
                {tokens.slice(0, 6).map((t) => (
                  <button key={t} onClick={() => click(t)}>
                    {t}
                  </button>
                ))}
              </div>
            )}
            {x.kind === "Tailwind" && (
              <div className="pills">
                {tokens.map((t) => (
                  <button
                    key={t}
                    aria-pressed={line.split(/\s+/).includes(t)}
                    onClick={() => click(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
export function Work({
  x,
  d,
  patch,
  attempt,
  retry,
  go,
  toast,
  number,
  total,
  advance,
  previous,
  end,
  library,
}) {
  const initial = pretty(x, x.start),
    [stack, setStack] = useState([
      retry ? (d.reviewDraft?.text ?? initial) : (d.drafts[x.id] ?? initial),
    ]),
    [at, setAt] = useState(0),
    line = stack[at];
  const [predict, answer] = useState(-1),
    [hint, setHint] = useState(0),
    [result, setResult] = useState(""),
    [target, setTarget] = useState(x.mode === 1 && !retry),
    [held, setHeld] = useState(false),
    [wide, setWide] = useState(true),
    [state, setState] = useState("Rest"),
    [popup, setPopup] = useState(""),
    [inspect, setInspect] = useState(false),
    [mini, setMini] = useState(false),
    [tab, setTab] = useState(""),
    [name, setName] = useState(x.title),
    [show, setShow] = useState((x.mode === 0 && !x.special && !retry) || x.lab),
    [assist, setAssist] = useState(false);
  const frame = useRef(),
    area = useRef(),
    helped =
      assist ||
      hint > 0 ||
      (retry ? !!d.reviewDraft?.help : !!d.records[x.id]?.hint),
    pass = result === "ok";
  const original = x.mode === 0 || x.lab ? x.start : x.goal;
  const diff = target || held,
    view = diff ? original : line;
  const issues =
    x.kind === "HTML"
      ? markup(line).error
      : x.kind === "Logic"
        ? compare(line, 2) == null
          ? "Use one comparison with seats."
          : ""
        : styleOf(x, line, wide, state).error;
  const editLine = (s) => {
    if (retry) patch({ reviewDraft: { id: x.id, text: s, help: helped } });
    else patch({ drafts: { ...d.drafts, [x.id]: s } });
    setResult("");
    setTarget(false);
  };
  const edit = (s) => {
    if (s === line) return;
    const b = [...stack.slice(0, at + 1), s].slice(-100);
    setStack(b);
    setAt(b.length - 1);
    editLine(s);
  };
  const step = (n) => {
    if (stack[n] !== undefined) {
      setAt(n);
      editLine(stack[n]);
    }
  };
  function help() {
    setHint(hint + 1);
    setAssist(true);
    if (retry) patch({ reviewDraft: { id: x.id, text: line, help: true } });
    else
      patch({
        records: { ...d.records, [x.id]: { ...d.records[x.id], hint: true } },
      });
  }
  function check() {
    if (x.lab) return;
    if (pass) {
      advance();
      return;
    }
    setTarget(false);
    const err = grade(x, line);
    setResult(err || "ok");
    attempt(!err, helped);
    requestAnimationFrame(() =>
      document
        .querySelector("footer .status")
        ?.scrollIntoView({ block: "nearest" }),
    );
  }
  useEffect(() => {
    const press = (e) => {
        if (document.querySelector("dialog[open],:popover-open")) return;
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          check();
          return;
        }
        if (e.target.closest("textarea,input")) return;
        if (
          e.key.toLowerCase() === "c" &&
          !e.ctrlKey &&
          !e.metaKey &&
          !e.altKey
        )
          setHeld(true);
        if (e.key.toLowerCase() === "z" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          step(at + (e.shiftKey ? 1 : -1));
        }
      },
      release = (e) => {
        if (e.type === "blur" || e.key.toLowerCase() === "c") setHeld(false);
      };
    window.addEventListener("keydown", press);
    window.addEventListener("keyup", release);
    window.addEventListener("blur", release);
    return () => {
      window.removeEventListener("keydown", press);
      window.removeEventListener("keyup", release);
      window.removeEventListener("blur", release);
    };
  });
  const close = () => setPopup("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(line);
      toast("Code copied");
    } catch {
      area.current.focus();
      area.current.select();
      toast("Code selected. Press Ctrl or ⌘ + C.");
    }
  };
  const scale = (v) => {
    const k = Math.min(
      50,
      Math.max(35, Math.ceil(36100 / frame.current.clientWidth)),
    );
    patch({ split: Math.min(100 - k, Math.max(k, Math.round(v))) });
  };
  const canvas = (
    <div className="canvas">
      <Scene {...{ x, line: view, wide, state, inspect }} />
    </div>
  );
  const selectors = (
    <>
      {(x.states || (x.lab && x.kind === "Tailwind")) && (
        <Menu
          label="Preview state"
          items={["Rest", "Hover", "Focus", "Disabled"].map((t) => ({
            label: t,
            selected: state === t,
            run: () => setState(t),
          }))}
        >
          {state}
        </Menu>
      )}
      <Menu
        label="Preview size"
        align="right"
        items={["Desktop", "Mobile"].map((t, i) => ({
          label: t,
          extra: i ? "375px" : "1024px",
          selected: wide === !i,
          run: () => setWide(!i),
        }))}
      >
        {wide ? <Monitor /> : <Smartphone />}
      </Menu>
    </>
  );
  const goal = pretty(x, x.goal),
    tip =
      x.kind === "HTML"
        ? "Look for " +
          [...new Set(x.goal.match(/<[a-z0-9]+/g))]
            .map((t) => t.slice(1))
            .join(", ") +
          " in your markup."
        : x.kind === "Logic"
          ? "Trace the condition for 0, 2 and 3 seats. Check whether equality belongs in the comparison."
          : "Inspect " +
            [
              ...new Set([
                ...Object.keys(styleOf(x, x.goal).style),
                ...Object.keys(styleOf(x, x.goal, true, "Focus").style),
              ]),
            ].join(", ") +
            ".";
  const remix = () => {
    const lab =
      list.find((a) => a.lab && a.scene === x.scene && a.kind === x.kind) ||
      list.find((a) => a.lab && a.kind === x.kind);
    go(lab, false, line, x.id);
  };
  const nextText = retry
    ? "Review queue"
    : end
      ? "Progress"
      : number === total
        ? "Continue"
        : x.mode === 0
          ? "Next lesson"
          : "Next challenge";
  return (
    <main className="workspace">
      <div className="headline">
        <h1>{x.title}</h1>
        {x.lab ? (
          <button className="hint" onClick={library}>
            <Folder />
            Saved
          </button>
        ) : (
          <button
            className="hint"
            aria-expanded={hint > 0}
            onClick={() => (hint ? setHint(0) : help())}
          >
            <Lightbulb />
            Hint
            <ChevronDown />
          </button>
        )}
      </div>
      {!x.lab && <p className="task">{x.task}</p>}
      {x.special && <Brief x={x} line={line} />}
      {hint > 0 && (
        <div className="explanation">
          <p>{x.why}</p>
          {hint >= 2 && <p>{tip}</p>}
          {hint >= 3 && <pre>{goal}</pre>}
          {hint < 3 && (
            <button onClick={help}>
              {hint === 1 ? "Another hint" : "Reveal solution"}
              <ArrowRight />
            </button>
          )}
        </div>
      )}
      <div className="frame" ref={frame} style={{ "--split": d.split + "%" }}>
        <section className="editor pane">
          <div className="bar">
            <strong>
              <Code2 />
              {titles[x.kind]}
            </strong>
            <div className="actions">
              <Tool title="Undo" click={() => step(at - 1)} disabled={!at}>
                <Undo2 />
              </Tool>
              <Tool
                title="Redo"
                click={() => step(at + 1)}
                disabled={at === stack.length - 1}
              >
                <Redo2 />
              </Tool>
              <Tool title="Reset" click={() => edit(initial)}>
                <RotateCcw />
              </Tool>
              <Tool title="Copy code" click={copy}>
                <Copy />
              </Tool>
            </div>
          </div>
          <Editor {...{ x, line, edit, area }} />
          {issues && (
            <div className="issue" role="status">
              {issues}
            </div>
          )}
          <div className="manual">
            <button onClick={() => setPopup("ref")}>
              <BookOpen />
              {x.lab ? x.kind + " reference" : "Lesson notes"}
            </button>
            <button
              onClick={() => {
                if (!show && !x.lab && (retry || x.mode || x.special)) {
                  setAssist(true);
                  if (retry)
                    patch({
                      reviewDraft: { id: x.id, text: line, help: true },
                    });
                  else
                    patch({
                      records: {
                        ...d.records,
                        [x.id]: { ...d.records[x.id], hint: true },
                      },
                    });
                }
                setShow(!show);
              }}
              aria-expanded={show}
            >
              {show ? "Hide controls" : x.lab ? "Controls" : "Use assistance"}
              <ChevronDown />
            </button>
          </div>
          {show && (
            <Inspector
              {...{
                x,
                line,
                edit,
                area,
                wide,
                state,
                mode: tab,
                setMode: setTab,
              }}
            />
          )}
        </section>
        <div
          className="divider"
          role="separator"
          aria-label="Editor width"
          aria-valuenow={d.split}
          aria-valuemin="35"
          aria-valuemax="65"
          aria-orientation="vertical"
          tabIndex={0}
          onDoubleClick={() => scale(46)}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) {
              const b = frame.current.getBoundingClientRect();
              scale(((e.clientX - b.left) / b.width) * 100);
            }
          }}
          onKeyDown={(e) => {
            if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
              e.preventDefault();
              scale(d.split + (e.key === "ArrowLeft" ? -2 : 2));
            }
          }}
        >
          <GripVertical />
        </div>
        <section className={"pane preview" + (mini ? " mini" : "")}>
          <div className="bar">
            <strong>
              <span className="liveDot" />
              Preview
            </strong>
            <button
              className="foldPreview"
              aria-label="Toggle preview"
              onClick={() => setMini(!mini)}
            >
              <ChevronRight />
            </button>
            <div className="actions">
              <div className="switcher">
                <button
                  aria-pressed={!diff}
                  onClick={() => {
                    setTarget(false);
                    setMini(false);
                  }}
                >
                  {x.mode === 1 ? "Yours" : "Live"}
                </button>
                <button
                  aria-pressed={diff}
                  onClick={() => {
                    setTarget(true);
                    setMini(false);
                  }}
                >
                  {x.mode === 1 || x.mode === 2 ? "Target" : "Before"}
                </button>
              </div>
              {selectors}
              <Tool title="Expand preview" click={() => setPopup("full")}>
                <Maximize2 />
              </Tool>
            </div>
          </div>
          {canvas}
          <div className="under">
            <button aria-pressed={inspect} onClick={() => setInspect(!inspect)}>
              <Scan />
              Inspect
            </button>
            <span>
              {wide ? "Desktop" : "Mobile"}
              {x.states ? " · " + state : ""}
            </span>
          </div>
        </section>
      </div>
      <footer className={pass ? "success" : result ? "error" : ""}>
        <div className="status" role="status">
          {pass ? (
            <>
              <Check />
              <span>
                {helped
                  ? "Solved with help. "
                  : retry
                    ? "Review passed. "
                    : "Correct. "}
                {x.why}
              </span>
            </>
          ) : result ? (
            <>
              <TriangleAlert />
              {result}
            </>
          ) : (
            <span>
              {retry ? "Review" : x.group} · {number} of {total}
            </span>
          )}
        </div>
        <div className="footerActions">
          {previous && (
            <button className="back" onClick={previous}>
              <ArrowLeft />
              Previous
            </button>
          )}
          {pass && (
            <button className="back" onClick={remix}>
              Remix
            </button>
          )}
          {x.lab ? (
            <button className="primary" onClick={() => setPopup("save")}>
              <Save />
              Save a copy
            </button>
          ) : (
            <button className="primary" onClick={check}>
              {pass
                ? nextText
                : x.mode === 2
                  ? "Run checks"
                  : x.mode === 1
                    ? "Check result"
                    : "Check answer"}
              {pass ? <ArrowRight /> : <CornerDownLeft />}
            </button>
          )}
        </div>
      </footer>
      {popup === "full" && (
        <Modal title="Preview" kind="full" close={close}>
          <div className="actions">{selectors}</div>
          {canvas}
        </Modal>
      )}
      {popup === "ref" && (
        <Modal title={x.kind + " reference"} close={close}>
          <div className="reference">
            <h3>{notes[x.unit][0]}</h3>
            <Diagram unit={x.unit} />
            <p>{notes[x.unit][1]}</p>
            <pre>{notes[x.unit][2]}</pre>
            <p>{notes[x.unit][3]}</p>
            <div className="prediction">
              <b>{quiz[x.unit][0]}</b>
              <div>
                {quiz[x.unit][1].map((a, i) => (
                  <button
                    key={a}
                    aria-pressed={i === predict}
                    onClick={() => answer(i)}
                  >
                    {a}
                  </button>
                ))}
              </div>
              {predict >= 0 && (
                <p role="status">
                  {predict === quiz[x.unit][2]
                    ? "Correct. " + quiz[x.unit][3]
                    : "Try again. " + quiz[x.unit][3]}
                </p>
              )}
            </div>
            <hr />
            <p>{desc[x.kind]}</p>
            {x.kind === "HTML" ? (
              <p>
                Headings h1 to h3, p, strong, span, div, article, section, main,
                header, footer, nav, ul, ol, li, a, form, input, label and
                button. Links use local paths. Forms stay in the preview.
              </p>
            ) : x.kind === "Logic" ? (
              <p>
                Each row has a different seat count. The first branch runs when
                the expression returns true. Try seats === 2 to match only the
                row with two seats.
              </p>
            ) : x.kind === "Tailwind" ? (
              options.map((t) => (
                <div className="field" key={t}>
                  <b>{t}</b>
                  <code>{cssText(table[t])}</code>
                </div>
              ))
            ) : (
              <>
                <p>
                  Edit one CSS declaration block. The preview supports box
                  sizing, spacing, borders, backgrounds, text, Flexbox and Grid.
                </p>
                <pre>
                  {
                    "display: flex;\nalign-items: center;\ngap: 8px;\npadding: 12px 16px;"
                  }
                </pre>
              </>
            )}
          </div>
        </Modal>
      )}
      {popup === "save" && (
        <Modal title="Save experiment" close={close}>
          <form
            className="reference"
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              patch({
                saved: [
                  { id: x.id, origin: x.origin, code: line, name: name.trim() },
                  ...d.saved,
                ],
              });
              close();
              toast("Experiment saved");
            }}
          >
            <input
              aria-label="Name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={60}
            />
            <button className="primary">Save copy</button>
          </form>
        </Modal>
      )}
    </main>
  );
}
