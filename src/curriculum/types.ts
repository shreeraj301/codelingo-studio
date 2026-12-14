export type Activity = {
  id: string;
  unit: number;
  title: string;
  scene: string;
  task: string;
  start: string;
  goal: string;
  why: string;
  mode: 0 | 1 | 2 | 3;
  kind: "CSS" | "Tailwind" | "Logic" | "HTML" | "JavaScript";
  group: string;
  lab: boolean;
  special: boolean;
  responsive: boolean;
  states: boolean;
};
