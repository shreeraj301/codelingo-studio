import { css } from "@codemirror/lang-css";
import { useEffect, useRef } from "react";
import {
  EditorView,
  keymap,
  highlightActiveLine,
  drawSelection,
  lineNumbers,
} from "@codemirror/view";
import { javascript } from "@codemirror/lang-javascript";
import {
  history,
  historyKeymap,
  defaultKeymap,
  undo,
  redo,
  indentWithTab,
} from "@codemirror/commands";
import {
  syntaxHighlighting,
  HighlightStyle,
  bracketMatching,
} from "@codemirror/language";
import { tags } from "@lezer/highlight";
import { Undo2, Redo2, RotateCcw, Play, Square } from "lucide-react";
const highlight = HighlightStyle.define([
  { tag: tags.keyword, color: "var(--cat-key)" },
  {
    tag: [tags.propertyName, tags.function(tags.variableName)],
    color: "var(--cat-prop)",
  },
  { tag: tags.string, color: "var(--green)" },
  { tag: tags.comment, color: "var(--weak)", fontStyle: "italic" },
  { tag: [tags.bool, tags.number], color: "var(--accent)" },
]);
type Props = {
  initial: string;
  filename?: string;
  check?: () => void;
  change: (text: string) => void;
  run: () => void;
  busy: boolean;
  reset: () => void;
};
export function Editor(props: Props) {
  const host = useRef<HTMLDivElement>(null),
    view = useRef<EditorView | null>(null),
    latest = useRef(props);
  latest.current = props;
  useEffect(() => {
    const instance = new EditorView({
      parent: host.current!,
      doc: latest.current.initial,
      extensions: [
        props.filename?.endsWith(".css")
          ? css()
          : javascript({
              jsx: true,
              typescript: /\.tsx?$/.test(props.filename ?? ""),
            }),
        history(),
        lineNumbers(),
        highlightActiveLine(),
        drawSelection(),
        EditorView.lineWrapping,
        bracketMatching(),
        syntaxHighlighting(highlight),
        EditorView.contentAttributes.of({ "aria-label": "Edit code" }),
        keymap.of([
          {
            key: "Mod-Enter",
            run() {
              (latest.current.check ?? latest.current.run)();
              return true;
            },
          },
          ...defaultKeymap,
          ...historyKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged)
            latest.current.change(update.state.doc.toString());
        }),
      ],
    });
    view.current = instance;
    return () => {
      instance.destroy();
      view.current = null;
    };
  }, []);
  return (
    <>
      <div className="cat-bar">
        <strong>
          <i>{props.filename?.split(".").pop()?.toUpperCase() || "JS"}</i>
          {props.filename || "catalogue.js"}
        </strong>
        <div>
          <button
            aria-label="Undo"
            onClick={() => view.current && undo(view.current)}
          >
            <Undo2 />
          </button>
          <button
            aria-label="Redo"
            onClick={() => view.current && redo(view.current)}
          >
            <Redo2 />
          </button>
          <button aria-label="Reset code" onClick={props.reset}>
            <RotateCcw />
          </button>
          <button className="cat-run" onClick={props.run}>
            {props.busy ? <Square /> : <Play />}
            {props.busy ? "Stop" : "Run"}
          </button>
        </div>
      </div>
      <div ref={host} className="cat-editor" />
    </>
  );
}
