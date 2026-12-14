import { useEffect, useRef, useState } from "react";
import Runner from "./runner.worker?worker&inline";
import type { Result } from "./data";
const empty: Result = { ids: [], logs: [], checks: [] };
type Options = {
  code: string;
  category: string;
  query: string;
  learn: boolean;
  finish: (result: Result) => void;
};
export function useCatalogue({
  code,
  category,
  query,
  learn,
  finish,
}: Options) {
  const [result, setResult] = useState(empty),
    [phase, setPhase] = useState<"preview" | "checking" | "idle">("preview");
  const worker = useRef<Worker | null>(null),
    timeout = useRef(0),
    debounce = useRef(0),
    sequence = useRef(0);
  const onCheck = useRef(finish);
  onCheck.current = finish;
  function cancel() {
    sequence.current++;
    clearTimeout(debounce.current);
    clearTimeout(timeout.current);
  }
  function dispose() {
    cancel();
    worker.current?.terminate();
    worker.current = null;
  }
  function stop(error = "Run stopped. Edit the code or press Run to restart.") {
    dispose();
    setPhase("idle");
    setResult({ ...empty, error });
  }
  function run(check = false, group = category, search = query) {
    cancel();
    if (code.length > 24000)
      return stop("Keep this exercise under 24,000 characters.");
    const seq = sequence.current;
    setPhase(check ? "checking" : "preview");
    try {
      const runner = (worker.current ??= new Runner());
      runner.onmessage = ({ data }) => {
        if (data.seq !== sequence.current || seq !== sequence.current) return;
        clearTimeout(timeout.current);
        setPhase("idle");
        setResult((old) => ({
          ...data,
          checks: check ? data.checks : old.checks,
        }));
        if (check) onCheck.current(data);
      };
      runner.onerror = (e) => {
        e.preventDefault();
        stop("The JavaScript runner could not start. Try Run again.");
      };
      timeout.current = window.setTimeout(
        () => stop("Run timed out. Check your loops and try again."),
        3000,
      );
      runner.postMessage({
        seq,
        check,
        code,
        category: group,
        query: search,
        learn,
      });
    } catch {
      stop("This browser could not start a worker.");
    }
  }
  useEffect(() => dispose, []);
  useEffect(() => setResult((old) => ({ ...old, checks: [] })), [code]);
  useEffect(() => {
    cancel();
    setPhase("idle");
    debounce.current = window.setTimeout(() => run(), 120);
    return cancel;
  }, [code, category, query]);
  return {
    result,
    busy: phase !== "idle",
    checking: phase === "checking",
    run,
    stop,
  };
}
