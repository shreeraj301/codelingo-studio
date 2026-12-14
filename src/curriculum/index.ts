import { starters } from "./starters.ts";
import { javascriptActivities } from "./javascript.ts";
import { reactActivities } from "./react.ts";
import { catalogue } from "./catalogue.ts";
import { lessons } from "./lessons.ts";
import { practice } from "./practice.ts";
import { debug } from "./debug.ts";
import { playground } from "./playground.ts";
import { projects } from "./projects.ts";
import { assessments } from "./assessments.ts";
export const units = [
  "Reading interfaces",
  "HTML essentials",
  "Box model & spacing",
  "Color & typography",
  "Flexbox",
  "CSS Grid",
  "Applied Tailwind",
  "Responsive layouts",
  "Component states",
  "Conditional logic",
  "Project catalogue",
];
export const tabs = ["Learn", "Practice", "Debug", "Playground"];
export const list = [
  ...lessons,
  ...catalogue.filter((a) => a.mode === 0),
  ...practice,
  ...catalogue.filter((a) => a.mode === 1),
  ...debug,
  ...catalogue.filter((a) => a.mode === 2),
  ...playground,
  ...catalogue.filter((a) => a.mode === 3),
  ...[...javascriptActivities, ...reactActivities].filter((x) => !x.special),
  ...projects,
  ...[...javascriptActivities, ...reactActivities].filter(
    (x) => x.group === "Projects",
  ),
  ...assessments,
  ...[...javascriptActivities, ...reactActivities].filter(
    (x) => x.group === "Assessments",
  ),
];
export { starters };
export const workspaces = [...list, ...starters];
export const get = (id: string) =>
  workspaces.find((a) => a.id === id) || list[0];
export const core = list.filter((x) => !x.mode && !x.special);
export const groups = (i: number) =>
  Array.from(new Set(list.filter((x) => x.mode === i).map((x) => x.group)));
