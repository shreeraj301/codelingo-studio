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
];
export const tabs = ["Learn", "Practice", "Debug", "Playground"];
export const list = [
  ...lessons,
  ...practice,
  ...debug,
  ...playground,
  ...projects,
  ...assessments,
];
export const get = (id: string) => list.find((a) => a.id === id) || list[0];
export const core = list.filter((x) => !x.mode && !x.special);
export const groups = (i: number) =>
  Array.from(new Set(list.filter((x) => x.mode === i).map((x) => x.group)));
