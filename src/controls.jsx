import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectItemIndicator,
} from "@ui-sdk/react/select";
import { Tabs, TabsList, TabsTab } from "@ui-sdk/react/tabs";
import { Check, ChevronDown, Pin, PinOff, X } from "lucide-react";
import {
  EditorView,
  lineNumbers,
  keymap,
  highlightActiveLine,
  drawSelection,
} from "@codemirror/view";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { syntaxHighlighting, HighlightStyle } from "@codemirror/language";
import { tags } from "@lezer/highlight";
export function Choice({ label, items, value, change }) {
  return (
    <Select
      items={items}
      value={value}
      onValueChange={(v) => {
        if (v) change(v);
      }}
    >
      <SelectTrigger className="choice" aria-label={label}>
        <SelectValue />
        <ChevronDown size={14} />
      </SelectTrigger>
      <SelectContent sideOffset={6} className="options43">
        {items.map((item) => (
          <SelectItem className="option43" key={item} value={item}>
            {item}
            <SelectItemIndicator>
              <Check size={15} />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
export function Segments({ label, items, value, change }) {
  return (
    <Tabs value={value} onValueChange={(v) => change(v)}>
      <TabsList className="segments" aria-label={label}>
        {items.map((item) => (
          <TabsTab
            key={item}
            value={item}
            className={value === item ? "chosen" : ""}
          >
            {item}
          </TabsTab>
        ))}
      </TabsList>
    </Tabs>
  );
}
export function Panel({ title, kind, children, close }) {
  const pane = useRef(null),
    [pin, setPin] = useState(false),
    [width, setWidth] = useState(352);
  const dismiss = useRef(close);
  dismiss.current = close;
  useEffect(() => {
    const prev = document.activeElement;
    pane.current?.focus({ preventScroll: true });
    function back(e) {
      if (
        e.key === "Escape" &&
        !document.querySelector(".options43[data-open],.options43:popover-open")
      ) {
        e.stopPropagation();
        dismiss.current();
      }
    }
    document.addEventListener("keydown", back);
    return () => {
      document.removeEventListener("keydown", back);
      if (prev?.isConnected) prev.focus({ preventScroll: true });
    };
  }, []);
  useLayoutEffect(() => {
    let shell = document.querySelector(".shell43");
    if (pin) {
      shell.style.setProperty("--dock", width + "px");
      shell.classList.add("docked");
    }
    return () => shell.classList.remove("docked");
  }, [pin, width]);

  const small =
    /^(Reset|New set|Restore|Save copy|Save experiment|New file)/.test(title);
  return (
    <section
      ref={pane}
      aria-label={title}
      role="region"
      tabIndex={-1}
      style={{ "--panel": width + "px" }}
      className={
        "side43 " +
        (kind || "") +
        (small ? " confirm43" : "") +
        (["Preview", "Full preview"].includes(title) ? " big43" : "")
      }
    >
      {!small && (
        <div
          className="edge43"
          role="separator"
          tabIndex={0}
          aria-label="Inspector width"
          aria-orientation="vertical"
          aria-valuenow={width}
          aria-valuemin={300}
          aria-valuemax={440}
          onPointerDown={(e) => e.target.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (e.target.hasPointerCapture(e.pointerId))
              setWidth(Math.min(440, Math.max(300, innerWidth - e.clientX)));
          }}
          onKeyDown={(e) => {
            if (e.key.startsWith("Arrow"))
              setWidth(
                Math.min(
                  440,
                  Math.max(300, width + (e.key === "ArrowLeft" ? 8 : -8)),
                ),
              );
          }}
        />
      )}
      <div className="head43">
        <strong>{title}</strong>
        {!small && (
          <button
            className="pin43"
            aria-label="Pin inspector"
            aria-pressed={pin}
            onClick={() => setPin(!pin)}
          >
            {pin ? <PinOff /> : <Pin />}
          </button>
        )}
        <button aria-label="Close panel" onClick={close}>
          <X />
        </button>
      </div>
      <div className="sideBody">{children}</div>
    </section>
  );
}
const theme = HighlightStyle.define([
  { tag: [tags.tagName, tags.keyword, tags.operator], color: "var(--rust)" },
  {
    tag: [tags.attributeName, tags.propertyName, tags.number],
    color: "var(--blue43)",
  },
  { tag: [tags.string, tags.attributeValue], color: "var(--green)" },
]);
export function Source({ x, line, edit, area }) {
  const host = useRef(),
    editor = useRef(),
    latest = useRef(edit),
    silent = useRef(false);
  latest.current = edit;
  useLayoutEffect(() => {
    const view = (editor.current = new EditorView({
      parent: host.current,
      doc: line,
      extensions: [
        lineNumbers(),
        drawSelection(),
        history(),
        highlightActiveLine(),
        EditorView.lineWrapping,
        x.kind === "HTML" ? html() : x.kind === "CSS" ? css() : javascript(),
        syntaxHighlighting(theme),
        EditorView.contentAttributes.of({ "aria-label": "Edit code" }),
        keymap.of([...historyKeymap, ...defaultKeymap, indentWithTab]),
        EditorView.updateListener.of((u) => {
          if (u.docChanged && !silent.current)
            latest.current(u.state.doc.toString());
        }),
      ],
    }));
    const select = (anchor, head) =>
      view.dispatch({ selection: { anchor, head } });
    area.current = {
      focus: () => view.focus(),
      select: () => select(0, view.state.doc.length),
      setSelectionRange: select,
      get selectionStart() {
        return view.state.selection.main.from;
      },
      get selectionEnd() {
        return view.state.selection.main.to;
      },
    };
    return () => view.destroy();
  }, []);
  useLayoutEffect(() => {
    const v = editor.current;
    if (v.state.doc.toString() !== line) {
      silent.current = true;
      v.dispatch({
        changes: { from: 0, to: v.state.doc.length, insert: line },
      });
      silent.current = false;
    }
  }, [line]);
  return <div className="source cat-editor" ref={host} />;
}
