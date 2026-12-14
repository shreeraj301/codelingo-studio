import type { Activity } from "./types";

// Scratch files use their own draft IDs and never count toward the curriculum.
const component =
  "export default function App() {\n  return <main>Hello</main>\n}";
const definitions = [
  { kind: "HTML", scene: "post", start: "<h1>Hello</h1>" },
  { kind: "CSS", scene: "type", start: "font-size: 28px;" },
  {
    kind: "JavaScript",
    track: "JavaScript",
    engine: "dom",
    entry: "index.js",
    start:
      'export default function mount(root) {\n  root.textContent = "Hello"\n}',
    why: "The preview calls mount with an empty element. Add your interface to root.",
  },
  {
    kind: "React",
    track: "React",
    engine: "react",
    entry: "App.jsx",
    start: component,
    why: "The preview renders the default export from App.jsx.",
  },
  {
    kind: "TypeScript",
    track: "React",
    engine: "react",
    entry: "App.tsx",
    start: component,
    tsx: true,
    why: "The preview type-checks App.tsx before rendering its default export.",
  },
] as const;

export const starters: Activity[] = definitions.map((definition) => ({
  id: "scratch-" + definition.kind.toLowerCase(),
  title: "Untitled " + definition.kind,
  group: "Scratch files",
  lab: true,
  unit: 0,
  mode: 3,
  special: false,
  responsive: false,
  states: false,
  task: "",
  why: "",
  goal: definition.start,
  scene: "scratch",
  cases: [{ props: {}, steps: [] }],
  ...definition,
}));
