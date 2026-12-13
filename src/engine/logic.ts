export function compare(expr: string, n: number): boolean | null {
  const m = expr
    .trim()
    .replace(/^\((.*)\)$/, "$1")
    .match(/^(seats|\d+)\s*(===|!==|==|!=|<=|>=|<|>)\s*(seats|\d+)$/);
  if (!m || !m.includes("seats")) return null;
  const a = m[1] === "seats" ? n : +m[1],
    b = m[3] === "seats" ? n : +m[3];
  return {
    "===": a === b,
    "==": a === b,
    "!=": a !== b,
    "!==": a !== b,
    "<": a < b,
    ">": a > b,
    "<=": a <= b,
    ">=": a >= b,
  }[m[2] as "===" | "==" | "!=" | "!==" | "<" | ">" | "<=" | ">="];
}
export function output(x: { id: string }, expr: string, n: number) {
  const yes = compare(expr, n);
  if (yes == null) return "Invalid";
  if (x.id === "m3-else") return yes ? "Open" : "Almost full";
  if (x.id === "m3-both") return yes ? "Sold out" : "Open";
  if (x.id === "p-last") return yes ? "Last seat" : "Open";
  return yes ? "Almost full" : "Open";
}
export const seatRunner = Object.freeze({
  version: 1,
  run({
    source,
    activity,
  }: {
    source: string;
    activity: { id: string; goal: string };
  }) {
    const tests = [0, 1, 2, 3, 4, 5, 12, 50];
    const cases = tests.map((input) => ({
      input,
      actual: output(activity, source, input),
      expected: output(activity, activity.goal, input),
    }));
    const invalid = compare(source, 0) == null;
    const fail = cases.find((row) => row.actual !== row.expected);
    return {
      cases,
      passed: !invalid && !fail,
      message: invalid
        ? "Compare seats with a whole number, for example seats >= 6."
        : fail
          ? "At " +
            fail.input +
            " seats, expected “" +
            fail.expected +
            "” but got “" +
            fail.actual +
            "”."
          : "",
    };
  },
});
