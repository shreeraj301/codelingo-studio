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
  kind:
    | "CSS"
    | "Tailwind"
    | "Logic"
    | "HTML"
    | "JavaScript"
    | "React"
    | "TypeScript";
  engine?: "dom" | "react" | "logic";
  track?: "React" | "JavaScript";
  cases?: unknown[];
  entry?: string;
  tsx?: boolean;
  exam?: boolean;
  extra?: Record<string, string>;
  milestones?: string[];
  group: string;
  lab: boolean;
  special: boolean;
  responsive: boolean;
  states: boolean;
};
