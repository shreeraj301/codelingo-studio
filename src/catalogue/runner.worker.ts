import variant from "@jitl/quickjs-singlefile-browser-release-sync";
import { newQuickJSWASMModuleFromVariant } from "quickjs-emscripten-core";
import {
  projects,
  categories,
  filterProjects,
  type Project,
  type Result,
} from "./data";
const ready = newQuickJSWASMModuleFromVariant(variant);
type Scenario = [string, string, string, Project[]?];
function scenarios(learn: boolean): Scenario[] {
  const cases: Scenario[] = categories.map((category) => [
    category,
    category,
    "",
  ]);
  cases.push(
    [
      "New collection",
      "Homes",
      "",
      [
        { id: 7, name: "Stone House", city: "Goa", type: "Homes" },
        projects[2],
        projects[3],
      ],
    ],
    ["Empty collection", "All", "", []],
  );
  if (!learn)
    cases.push(
      ["Partial name", "All", "ouse"],
      ["Mixed case and spaces", "All", "  sTuDio "],
      ["No matches", "All", "Museum"],
      ["Both filters", "Homes", "studio"],
      ["Category with search", "Culture", "clay"],
      ["Whitespace only", "Work", "  "],
    );
  return cases;
}
const describe = (rows: Project[]) =>
  rows.map((p) => p.name).join(", ") || "No projects";
self.onmessage = async ({ data }) => {
  const { code, category, query, check, learn, seq } = data;
  const result: Result = { ids: [], logs: [], checks: [] };
  try {
    const engine = await ready;
    // Give each test its own realm so mutations cannot leak across cases.
    function evaluate(
      rows: Project[],
      group: string,
      search: string,
      show = false,
    ): Project[] {
      const vm = engine.newContext();
      const stop = Date.now() + 250;
      vm.runtime.setMemoryLimit(8 * 1024 * 1024);
      vm.runtime.setMaxStackSize(256 * 1024);
      vm.runtime.setInterruptHandler(() => Date.now() > stop);
      try {
        const script = [
          'const output=[];const console={log(...args){if(output.length<32) output.push(args.map(v=>typeof v==="string"?v:JSON.stringify(v)??String(v)).join(" ").slice(0,500))}};',
          "const run = (()=>{",
          code,
          ";return select;})();",
          "const matches=run(..." +
            JSON.stringify([rows, group, search]) +
            ");",
          'if(!Array.isArray(matches))throw Error("Return an array of projects from select().");',
          'if(matches.length>100)throw Error("Return at most 100 projects.");',
          "JSON.stringify({matches,output})",
        ].join("\n");
        const answer = vm.evalCode(script, "catalogue.js");
        if (answer.error) {
          const problem = vm.dump(answer.error);
          answer.error.dispose();
          const line =
            Number(
              /catalogue\.js:(\d+)/.exec(String(problem?.stack ?? ""))?.[1],
            ) - 2;
          if (problem?.message === "interrupted")
            throw Error("Execution stopped. Check for a loop that never ends.");
          throw Error(
            (line > 0 && line <= code.split("\n").length
              ? "Line " + line + ": "
              : "") + (problem?.message || String(problem)),
          );
        }
        const raw = vm.getString(answer.value);
        answer.value.dispose();
        const response = JSON.parse(raw);
        if (show)
          result.logs = response.output
            .filter((v: unknown) => typeof v === "string")
            .slice(0, 32);
        if (!Array.isArray(response.matches) || response.matches.length > 100)
          throw Error("Return an array of up to 100 projects.");
        return response.matches.map((p: Project) => {
          const original = rows.find((v) => v.id === p?.id);
          if (
            !original ||
            original.name !== p.name ||
            original.city !== p.city ||
            original.type !== p.type
          )
            throw Error("Return projects from the original collection.");
          return original;
        });
      } finally {
        vm.dispose();
      }
    }
    result.ids = evaluate(projects, category, query, true).map((p) => p.id);
    if (check)
      for (const [label, group, search, rows = projects] of scenarios(learn)) {
        const actual = evaluate(rows, group, search),
          expected = filterProjects(rows, group, search);
        const ok =
          actual.length === expected.length &&
          actual.every((p, i) => p.id === expected[i].id);
        result.checks.push({
          label,
          ok,
          want: describe(expected),
          got: describe(actual),
        });
      }
  } catch (error) {
    result.error = error instanceof Error ? error.message : String(error);
  }
  self.postMessage({ ...result, seq });
};
