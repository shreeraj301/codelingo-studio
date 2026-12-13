import { Measure } from "./teach";
import React, { useState } from "react";
import {
  ChevronRight,
  Plus,
  ArrowUpRight,
  Layers,
  Search,
  Folder,
  CalendarDays,
  Box,
  Image,
  Grid2X2,
} from "lucide-react";
import { styleOf, markup, output, toJS } from "../engine";
function build(node, i) {
  if (typeof node === "string") return node;
  const props = { key: i };
  for (const [k, v] of Object.entries(node.attrs)) {
    if (k === "class") continue;
    if (k === "href") {
      props.href = "#";
      props.onClick = (e) => e.preventDefault();
      props.title = v;
    } else if (k === "id") props.id = "lesson-" + v;
    else if (k === "for") props.htmlFor = "lesson-" + v;
    else if (k === "value") props.defaultValue = v;
    else props[k] = v;
  }
  return React.createElement(
    node.tag,
    props,
    node.tag === "input" ? undefined : node.children.map(build),
  );
}
export function Scene({ x, line, wide, state, inspect }) {
  const box = React.useRef();
  const [msg, set] = useState(""),
    [hover, H] = useState(false),
    [f, F] = useState(false);
  const active =
    state !== "Rest" ? state : f ? "Focus" : hover ? "Hover" : "Rest";
  const s = x.scene,
    o = styleOf(x, line, wide, active);
  const style = toJS(o.style);
  const attrs = {
    style,
    className: "subject " + s + (inspect ? " measuring" : ""),
    onMouseEnter: () => H(true),
    onMouseLeave: () => H(false),
    onFocus: () => F(true),
    onBlur: () => F(false),
  };
  const dom = markup(x.kind === "HTML" ? line : "");
  const submit = (e) => {
    e.preventDefault();
    set("Form validated");
    setTimeout(() => set(""), 1600);
  };
  let result;
  if (s === "post" || s === "invite")
    result = (
      <div className={"paper " + s}>
        {s === "invite" && (
          <>
            <Print />
            <div className="greet">
              <b>Welcome to Forma</b>
              <p>You’ve been invited to the studio.</p>
            </div>
          </>
        )}
        <div
          className={"markup" + (inspect ? " measuring" : "")}
          onSubmit={submit}
          onClick={(e) => {
            const a = e.target.closest("a,button");
            if (a && !(a.type === "submit" && a.form)) {
              set(a.title || a.textContent);
              setTimeout(() => set(""), 1300);
            }
          }}
        >
          {dom.root.children.map(build)}
        </div>
      </div>
    );
  else if (s === "booking")
    result = (
      <div className="bookings">
        {[0, 1, 2, 3, 4, 12].map((n) => (
          <div key={n}>
            <CalendarDays />
            {n} {n === 1 ? "seat" : "seats"} left{" "}
            <span data-result={output(x, line, n)}>{output(x, line, n)}</span>
          </div>
        ))}
      </div>
    );
  else if (s === "action")
    result = (
      <div className="paper invite">
        <Print />
        <div className="greet">
          <b>Studio access</b>
          <p>Your project files are ready.</p>
        </div>
        <button {...attrs} disabled={state === "Disabled"}>
          Open files <ArrowUpRight />
        </button>
      </div>
    );
  else if (s === "art")
    result = (
      <div {...attrs}>
        <Print />
      </div>
    );
  else if (s === "plan")
    result = (
      <div {...attrs}>
        <Box />
        <strong>Studio plan</strong>
        <div>
          <b>₹990</b> / month
        </div>
        <small>Unlimited projects and exports</small>
      </div>
    );
  else if (s === "profile")
    result = (
      <div {...attrs}>
        <span>MK</span>
        <div>
          <strong>Mira Kapoor</strong>
          <small>Design lead at Forma</small>
        </div>
      </div>
    );
  else if (s === "settings")
    result = (
      <div {...attrs}>
        {["Profile", "Notifications", "Security"].map((v) => (
          <span key={v}>
            {v}
            <ChevronRight />
          </span>
        ))}
      </div>
    );
  else if (s === "tools")
    result = (
      <div {...attrs}>
        {["Edit", "Save", "Share"].map((v) => (
          <span key={v}>{v}</span>
        ))}
      </div>
    );
  else if (s === "toolbar")
    result = (
      <div {...attrs}>
        <strong>Projects</strong>
        <span>
          <Plus />
          New
        </span>
      </div>
    );
  else if (s === "tags")
    result = (
      <div {...attrs}>
        {[
          "Architecture",
          "Design",
          "Type",
          "Furniture",
          "Studio",
          "Art",
          "Print",
        ].map((v) => (
          <span key={v}>{v}</span>
        ))}
      </div>
    );
  else if (s === "search")
    result = (
      <div className="searchRow">
        <span {...attrs}>
          <Search />
          Search
        </span>
        <Grid2X2 />
        <Plus />
      </div>
    );
  else if (s === "center")
    result = (
      <div {...attrs}>
        <Layers />
      </div>
    );
  else if (s === "tiles")
    result = (
      <div {...attrs}>
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n}>
            <Print />
          </div>
        ))}
      </div>
    );
  else if (s === "split")
    result = (
      <div {...attrs}>
        <span>
          <Folder />
        </span>
        <span>
          <Image />
          Files
        </span>
      </div>
    );
  else if (s === "note")
    result = (
      <div className="notes">
        <b>Studio meeting</b>
        <div {...attrs}>10:30 AM</div>
      </div>
    );
  else if (s === "tag") result = <div {...attrs}>Available</div>;
  else if (s === "type") result = <div {...attrs}>Material studies</div>;
  else
    result = (
      <div {...attrs}>
        Light falls across the courtyard. The brick screen keeps the afternoon
        sun off the studio walls.
      </div>
    );
  return (
    <div className={"world " + (wide ? "wide" : "phoneSize")}>
      <div className="piece" ref={box}>
        {result}
        <Measure root={box} enabled={inspect} dep={line + wide + state} />
      </div>
      {msg && <output>{msg}</output>}
    </div>
  );
}

function Print() {
  return (
    <svg
      className="print"
      viewBox="0 0 360 124"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="360" height="124" fill="#FF8859" />
      <circle cx="255" cy="39" r="23" fill="#ffedc9" />
      <path d="M0 76L90 36L240 124H0" fill="#ef5425" />
      {Array.from({ length: 28 }, (_, i) => (
        <path
          key={i}
          d={"M" + (90 - i * 4) + " " + (36 + i * 1.78) + " l150 88"}
          stroke="#ae3319"
          strokeWidth="1"
        />
      ))}
      <path d="M-10 118 L148 17 L206 61 L206 130 H-10" fill="#ffbd82" />
      <path d="M148 17 L206 61 V128 H148Z" fill="#6b281c" />
      {Array.from({ length: 25 }, (_, i) => (
        <path
          key={i}
          d={"M" + (148 + 2.35 * i) + " " + (17 + 1.78 * i) + " V128"}
          stroke="#241c1a"
          strokeWidth="1.5"
        />
      ))}
      {Array.from({ length: 23 }, (_, i) => (
        <path
          key={i}
          d={"M" + (148 - i * 7) + " " + (17 + i * 4.48) + " V128"}
          stroke="#de5329"
          strokeWidth="1.1"
        />
      ))}
      <path d="M40 128 L313 36 L370 66 V128" fill="#fa5724" />
      {Array.from({ length: 42 }, (_, i) => (
        <path
          key={i}
          d={"M" + (313 - i * 6.5) + " " + (36 + i * 2.19) + " l8 5 v96"}
          fill="none"
          stroke="#9a2816"
          strokeWidth={1.4}
        />
      ))}
      <path d="M313 36L370 66V130H313Z" fill="#251e20" />
      <path d="M153 130L364 74V130Z" fill="#341f1c" />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={"M153 " + (130 + 4 * i) + " l212 -56"}
          stroke="#f6763a"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
