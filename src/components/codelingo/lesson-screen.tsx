import { useEffect, useState } from "react";
import { Check, HeartCrack, Lightbulb, ArrowRight, CornerDownLeft, CircleAlert, ChevronDown } from "lucide-react";
import { CodeEditor } from "@/components/codelingo/code-editor";
import { Confetti } from "@/components/codelingo/confetti";
import { PreviewStage } from "@/components/codelingo/preview-stage";
import { RichText } from "@/components/codelingo/rich-text";
import { ensureToken, toggleToken } from "@/lib/classes";
import { findLesson, gradeLesson, lineKey, moduleOf, nextLesson, type Lesson } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";
import { playChime, playMiss } from "@/lib/sfx";


type Status = "idle" | "bad" | "ok";

type LessonScreenProps = {
  lessonId: string;
  onContinue: (lesson: Lesson) => void;
};

export function LessonScreen({ lessonId, onContinue }: LessonScreenProps) {
  const lesson = findLesson(lessonId);
  const module = moduleOf(lesson.id);
  const place = module.lessons.findIndex((item) => item.id === lesson.id) + 1;
  const [value, setValue] = useState(lesson.initial);
  const [status, setStatus] = useState<Status>("idle");
  const [attempts, setAttempts] = useState(0);
  const [note, setNote] = useState("");
  const [lastWrong, setLastWrong] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const [burst, setBurst] = useState(false);
  const hearts = useProgress((state) => state.hearts);
  const loseHeart = useProgress((state) => state.loseHeart);
  const refillHearts = useProgress((state) => state.refillHearts);

  const [hint,setHint] = useState(false);
  const [focus,setFocus] = useState("");
  const earned = useProgress(s=>s.completed.includes(lesson.id));

  useEffect(() => {
    if (!burst) return;
    const timer = window.setTimeout(() => setBurst(false), 1600);
    return () => window.clearTimeout(timer);
  }, [burst]);

  function edit(next: string) {
    setValue(next);
    if (status !== "idle") {
      setStatus("idle");
      setNote("");
    }
  }

  function insert(chunk: string) {
    if (lesson.editor === "line") {
      edit(chunk.trim());
      return;
    }
    const next = chunk
      .split(/\s+/)
      .filter(Boolean)
      .reduce((acc, token) => ensureToken(acc, token), value);
    edit(next);
  }

  function check() {
    if (hearts <= 0) return;
    setHint(false);
    const grade = gradeLesson(lesson, value);
    if (grade.ok) {
      setHint(false);
      setStatus("ok");
      setNote(lesson.success);
      playChime();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && !earned && place === module.lessons.length) setBurst(true);
      return;
    }
    const signature = lineKey(lesson, value);
    if (signature === lastWrong) {
      setStatus("bad");
      setNote("Change the line first. The same answer will not spend another heart.");
      return;
    }
    setLastWrong(signature);
    const left = loseHeart();
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setStatus("bad");
    setShake((tick) => tick + 1);
    playMiss();
    setNote(failureCopy(lesson, nextAttempts, grade, left));
  }

  function submit() {
    if (status === "ok") onContinue(lesson);
    else check();
  }


  const out = hearts <= 0 && status !== "ok";
  const success = status === "ok";
  const action = out ? "Refill hearts" : success ? (nextLesson(lessonId) ? "Continue" : "Finish course") : "Check answer";
  return <main className="wrap lesson">
    {burst && <Confetti/>}
    <div className="intro">
      <div className="eyebrow">Module {module.index} <span>/</span> {module.title}</div>
      <div className="headline">
        <h1>{lesson.title}</h1>
        <button className="hint" aria-expanded={hint} onClick={()=>setHint(!hint)}><Lightbulb size={17}/> Hint <ChevronDown size={15}/></button>
      </div>
      <p className="task"><RichText text={lesson.instruction} onCode={insert}/></p>
      {hint && <aside className="explain"><RichText text={lesson.body}/> <RichText text={attempts>=2?lesson.reveal:lesson.hint} onCode={insert}/></aside>}
    </div>
    <div className="workspace">
      <CodeEditor lesson={lesson} value={value} onChange={edit} onToggle={t=>lesson.editor==="line"?edit(t):edit(toggleToken(value,t))} onSubmit={submit} onFocusToken={setFocus}/>
      <PreviewStage lesson={lesson} value={value} focus={focus}/>
    </div>
    <div className={"dock "+status}>
      <div role="status" className="feedback">
        {status==="idle"?<><CornerDownLeft size={16}/><span>Press <kbd>Enter</kbd> to check your answer</span></>:
          <div key={shake} className="message">{success?<Check size={20}/>:<CircleAlert size={20}/>}<span><b>{success?(earned?"Correct! ":"Correct! +"+lesson.xp+" XP "):"Try again. "}</b><RichText text={note}/></span></div>}
      </div>
      <button className="primary" onClick={out?()=>{refillHearts();setStatus("idle");setLastWrong(null)}:submit}>{action}{out?<HeartCrack/>:success?<ArrowRight/>:<Check/>}</button>
    </div>
  </main>
}

function failureCopy(
  lesson: Lesson,
  attempts: number,
  grade: ReturnType<typeof gradeLesson>,
  heartsLeft: number,
): string {
  const heart = heartsLeft === 0 ? " Hearts are out." : "";
  if (grade.overridden[0]) {
    const { token, by } = grade.overridden[0];
    return `\`${by}\` is painting over \`${token}\`. Leave one class for that job.${heart}`;
  }
  if (attempts >= 2) return `${lesson.reveal}${heart}`;
  return `${lesson.hint}${heart}`;
}
