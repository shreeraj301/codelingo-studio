import React, { useState, useLayoutEffect } from "react";
import { styleOf, put, markup } from "../engine";
export const notes = [
  [
    "Read from the inside out",
    "Look for the visible words first. The nearest opening tag names the element. Its matching closing tag tells you where the content ends.",
    "<button>Download</button>",
    "Change Download to Export. Which part of the line can stay the same?",
  ],
  [
    "Choose by purpose",
    "A heading names a section. A link goes somewhere. A button performs an action. Choose the element before styling it.",
    '<a href="/library">Library</a>',
    "Would a control that saves a draft need a destination?",
  ],
  [
    "Measure the box",
    "Follow the edge inward. A border surrounds the padding. Inside the padding is the content. Margin separates the whole box from its neighbours.",
    "width: 120px;\npadding: 8px 16px;\nbox-sizing: content-box;",
    "This box occupies 152px across before borders. Switch to border-box to include its insets in the 120px.",
  ],
  [
    "Set a readable rhythm",
    "The font size sets the scale. Line height controls the distance between baselines. Letter spacing changes the horizontal rhythm.",
    "font-size: 20px;\nline-height: 1.4;",
    "How tall is each line? Multiply the font size by 1.4 to get 28px.",
  ],
  [
    "Find the parent",
    "Flexbox positions the direct children of a parent. Justification distributes space on the main axis. Alignment works across it.",
    "display: flex;\nflex-direction: column;\njustify-content: center;",
    "With a column, which direction is the main axis? Try changing the direction to row.",
  ],
  [
    "Divide the available space",
    "Grid measures fixed tracks and gutters first. It divides the rest into fractional shares.",
    "display: grid;\ngrid-template-columns: 80px 1fr;\ngap: 12px;",
    "In a 320px container, the second track gets 228px. Increase the gap and see which track changes.",
  ],
  [
    "Translate a design value",
    "A utility represents one styling decision. Prefixes tell you which property it affects. Here, one spacing unit equals 4px.",
    "px-4 py-2 rounded-md",
    "The sides have 16px of padding. Top and bottom have 8px. The radius uses its own scale.",
  ],
  [
    "Start narrow",
    "A base class applies at all widths. An md: rule takes over from 768px in these exercises. Switch preview sizes to test both.",
    "text-base md:text-xl",
    "At 375px the text is 16px. At 1024px it becomes 20px. The card itself can still have a maximum width.",
  ],
  [
    "Test interaction states",
    "Hover is pointer feedback. Focus indicates the keyboard target. Disabled controls cannot perform the action. Use the state menu to inspect each case.",
    "bg-slate-800 hover:bg-blue-600",
    "What happens when the pointer leaves? The base style still applies.",
  ],
  [
    "Trace a boundary",
    "A comparison returns true or false. Evaluate the value just below the threshold, the exact threshold and the next value.",
    "seats >= 5",
    "At 4 the result is false. At 5 and 6 it is true. Which result changes if you remove the equals sign?",
  ],
];
export function Measure({ root, enabled, dep }) {
  const [b, B] = useState(null);
  useLayoutEffect(() => {
    if (!enabled) return;
    const node = root.current?.querySelector(".subject,.markup,.bookings");
    if (!node) return;
    const update = () => {
      const st = getComputedStyle(node),
        r = node.getBoundingClientRect(),
        p = root.current.getBoundingClientRect();
      B({
        w: Math.round(r.width),
        h: Math.round(r.height),
        pad: ["Top", "Right", "Bottom", "Left"].map((k) =>
          Math.round(parseFloat(st["padding" + k])),
        ),
        x: r.x - p.x,
        y: r.y - p.y,
      });
    };
    const ob = new ResizeObserver(update);
    ob.observe(node);
    ob.observe(root.current);
    update();
    return () => ob.disconnect();
  }, [enabled, dep]);
  if (!enabled || !b) return null;
  return (
    <div
      aria-hidden="true"
      className="ruler"
      style={{ top: b.y, left: b.x, width: b.w, height: b.h }}
    >
      <div style={{ borderWidth: b.pad.map((v) => v + "px").join(" ") }} />
      <b>
        {b.w} × {b.h}
      </b>
    </div>
  );
}
export function Sliders({ x, line, edit, style }) {
  const tw = x.kind === "Tailwind";
  const active = tw
    ? line.split(/\s+/).filter((t) => /^(px|py|p|gap)-\d+$/.test(t))
    : Object.keys(style).filter(
        (k) =>
          [
            "padding",
            "gap",
            "font-size",
            "border-radius",
            "margin-top",
          ].includes(k) && /^\d+px$/.test(style[k]),
      );
  return active.length ? (
    <div className="sliders">
      {active.map((t) => {
        const k = t.split("-")[0],
          val = tw ? Number(t.split("-")[1]) * 4 : parseInt(style[t]);
        const vals = tw
          ? [0, 4, 8, 12, 16, 20, 24, 32, 40, 48]
          : Array.from({ length: 65 }, (_, i) => i);
        const label = tw
          ? { px: "Horizontal", py: "Vertical", p: "Padding", gap: "Gap" }[k]
          : t;
        return (
          <label className="slider" key={tw ? k : t}>
            {label}
            <input
              type="range"
              min="0"
              max={vals.length - 1}
              value={Math.max(0, vals.indexOf(val))}
              onChange={(e) =>
                edit(
                  put(
                    x,
                    line,
                    tw
                      ? k + "-" + vals[e.target.value] / 4
                      : t + ": " + vals[e.target.value] + "px",
                  ),
                )
              }
            />
            <code>{val}px</code>
          </label>
        );
      })}
    </div>
  ) : null;
}
export function Brief({ x, line }) {
  const { style } = styleOf(x, line, true),
    low = styleOf(x, line, false).style,
    tree = markup(line).root.children[0],
    nodes = tree?.children || [],
    hover = styleOf(x, line, true, "Hover").style,
    focus = styleOf(x, line, true, "Focus").style;
  const tests = {
    "project-studio": [
      ["Article", tree?.tag === "article"],
      ["Page title", nodes[0]?.tag === "h1"],
      ["Description", nodes[1]?.tag === "p"],
      ["Work link", nodes[2]?.attrs?.href === "/work"],
    ],
    "project-plan": [
      ["Surface", !!(style["background-color"] && style.color)],
      ["Spacing", !!style.padding && style.padding !== "0"],
      ["Radius", !!style["border-radius"]],
      ["Sizing", !!(style.width && style["max-width"] && style["box-sizing"])],
    ],
    "project-board": [
      ["Grid", style.display === "grid"],
      [
        "Breakpoints",
        low["grid-template-columns"] !== style["grid-template-columns"],
      ],
      ["Gaps", low.gap !== style.gap],
      [
        "Surface",
        !!(
          style["background-color"] &&
          style.padding &&
          style["border-radius"]
        ),
      ],
    ],
    "test-structure": [
      ["Form", tree?.tag === "form"],
      ["Label", nodes[0]?.tag === "label"],
      ["Validation", nodes[1]?.attrs?.required],
      ["Submit", nodes[2]?.attrs?.type === "submit"],
    ],
    "test-layout": [
      ["Layout", style.display === "flex"],
      ["Alignment", !!style["align-items"]],
      ["Distribution", !!style["justify-content"]],
      ["Spacing", !!(style.padding && style.gap)],
    ],
    "test-adapt": [
      ["Color", !!style.color],
      ["Responsive", style["padding-left"] !== low["padding-left"]],
      ["Hover", hover["background-color"] !== style["background-color"]],
      ["Focus", !!focus["outline-width"]],
    ],
  };
  return (
    <div className="briefChecks" aria-label="Properties present">
      {tests[x.id]?.map(([label, on]) => (
        <span
          key={label}
          title={on ? "Added. Run checks to validate." : "Not yet added"}
        >
          <i data-active={!!on} />
          {label}
        </span>
      ))}
    </div>
  );
}
