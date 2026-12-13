import {useState,useEffect,useRef,type CSSProperties} from "react";
import {ArrowLeft,ArrowRight,Check,CornerDownLeft,Lightbulb,GripVertical,CircleAlert,ChevronDown} from "lucide-react";
import {familyOf,tokenize,interpret} from "@/lib/classes";
import {gradeLesson,type Lesson} from "@/lib/lessons";
import {playChime,playMiss} from "@/lib/sfx";
import {CodeEditor} from "./code-editor";
import {PreviewStage} from "./preview-stage";
import {RichText} from "./rich-text";
import {solution,replaceClass,saved,save,type Mode,describe} from "./studio-data";

type Props={lesson:Lesson;index:number;total:number;mode:Mode;previous:()=>void;advance:()=>void;finish:()=>void};
export function LessonScreen({lesson,index,total,mode,previous,advance,finish}:Props){
 const play=mode==="Playground",practice=mode==="Practice",debug=mode==="Debug";
 const key=mode+"."+lesson.id,logic=!!lesson.decide;
 const [stack,setStack]=useState<string[]>(()=>[saved(key,lesson.initial)]),[at,seek]=useState(0);
 const line=stack[at],target=solution(lesson);
 const [active,select]=useState(""),[over,hover]=useState(""),[compare,toggle]=useState(practice);
 const [hint,reveal]=useState(false),[result,report]=useState(""),[split,resize]=useState(()=>saved("split",46));
 const [held,hold]=useState(false);
 useEffect(()=>{
 const key=(e:KeyboardEvent)=>{if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key.toLowerCase()==="c"&&!(e.target as HTMLElement).closest("input,textarea,dialog,:popover-open")&&!document.querySelector("dialog[open]"))hold(true)};
 const release=(e:KeyboardEvent)=>{if(e.key.toLowerCase()==="c")hold(false)};
 const cancel=()=>hold(false);
 window.addEventListener("keydown",key);window.addEventListener("keyup",release);window.addEventListener("blur",cancel);return()=>{window.removeEventListener("keydown",key);window.removeEventListener("keyup",release);window.removeEventListener("blur",cancel)}
 },[]);
 useEffect(()=>{const handle=(e:any)=>{if(play&&!logic)pick(e.detail)};window.addEventListener("inspect-class",handle);return()=>window.removeEventListener("inspect-class",handle)});
 const current=over||active,ok=result==="ok";
 const frame=useRef<HTMLDivElement>(null),heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{heading.current?.focus({preventScroll:true})},[]);
 function update(s:string){
   save(key,s);report("");toggle(false);select("");hover("")
 }
 function edit(next:string){
   if(next===line)return;
   const list=[...stack.slice(0,at+1),next].slice(-120);
   setStack(list);seek(list.length-1);update(next);
 }
 function pick(t:string){
   const next=logic?t:replaceClass(line,t);
   edit(next);toggle(false);select(t);
 }
 function step(n:number){if(stack[n]!=null){seek(n);update(stack[n])}}
 function check(){
   if(ok){advance();return}
   if(play)return;
   toggle(false);
   const grade=gradeLesson(lesson,line);
   const unknown=logic?[]:interpret(line).unknown;
   const mismatch=grade.missing[0],overridden=grade.overridden[0];
   const goal=interpret(target).style;
   const exact=!practice||JSON.stringify(Object.entries(goal).sort())===JSON.stringify(Object.entries(grade.style).sort());
   if(exact&&grade.ok&&!unknown.length&&(!debug||logic||new Set(tokenize(line).map(familyOf)).size===tokenize(line).length)){
     report("ok");finish();playChime();reveal(false);select("");return;
   }
   playMiss();
   if(logic)report(lesson.hint);
   else if(unknown.length)report("Unknown class: "+unknown[0]+". Check the spelling or choose an option.");
   else if(overridden)report(overridden.by+" overrides "+overridden.token+". Remove the conflicting class.");
   else if(mismatch&&lesson.id&&lesson.title==="Button colors")report(mismatch==="text-white"?"The background is blue. Change the label to white.":"Use blue-600 for the button background.");else if(mismatch){const {name,v}=describe(mismatch);report("Check "+name.toLowerCase()+". Aim for "+v+".")}
   else if(practice&&!exact)report("Check for an extra or missing style. Compare every class with the target.");
   else report("Remove the extra class that sets the same property.")
 }
 useEffect(()=>{
  function keydown(e:KeyboardEvent){
   if(document.querySelector("dialog[open],:popover-open"))return;
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="z"){e.preventDefault();step(at+(e.shiftKey?1:-1))}
   if(e.key==="Enter"&&!e.defaultPrevented&&!play&&!e.isComposing&&!((e.target as HTMLElement).closest("button,input,textarea,[role=separator]"))){e.preventDefault();check()}
  }
  window.addEventListener("keydown",keydown);return()=>window.removeEventListener("keydown",keydown)
 });
 function scale(x:number){const limit=Math.max(35,Math.min(50,Math.ceil(36100/(frame.current?.clientWidth||900)))),n=Math.max(limit,Math.min(100-limit,Math.round(x)));resize(n);save("split",n)}
 return <main className="workspace">
 <div className="brief">
 <div className="headline"><h1 ref={heading} tabIndex={-1}>{lesson.title}</h1>
 {!play&&<button className="hint" onClick={()=>reveal(!hint)} aria-expanded={hint}><Lightbulb/>Hint<ChevronDown/></button>}</div>
 {!play&&<p className="task"><RichText text={lesson.instruction} onCode={pick}/></p>}
 {hint&&<div className="explanation"><RichText text={lesson.hint}/><div>Try {lesson.required.map(t=><button className="inlineCode" key={t} onClick={()=>pick(t)}>{t}</button>)}</div></div>}
 </div>
 <div ref={frame} className="frame" style={{"--split":split+"%"} as CSSProperties}>
 <CodeEditor {...{lesson,line,play,edit,pick,check,select,hover}} active={active} shown={current} reset={()=>{edit(lesson.initial);update(lesson.initial)}} undo={at>0?()=>step(at-1):undefined} redo={at<stack.length-1?()=>step(at+1):undefined}/>
 <div className="divider" role="separator" aria-label="Editor width" aria-valuemin={35} aria-valuemax={65} aria-valuenow={split} aria-orientation="vertical" tabIndex={0}
 onDoubleClick={()=>scale(46)} onPointerDown={e=>e.currentTarget.setPointerCapture(e.pointerId)}
 onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)){const r=frame.current!.getBoundingClientRect();scale(100*(e.clientX-r.left)/r.width)}}}
 onKeyDown={e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();scale(split+(e.key==="ArrowLeft"?-2:2))}}}><GripVertical/></div>
 <PreviewStage lesson={lesson} line={line} active={current} select={select} practice={practice||debug} other={practice||debug?target:lesson.initial} compare={held||compare} toggle={()=>toggle(!compare)}/>
 </div>
 <footer className={ok?"success":result?"error":""}>
 <div className="status" role="status">
 {ok?<><Check/>{logic?"Correct. Both outcomes match.":lesson.title==="Button colors"?"Correct. The label is white on blue.":"Correct. "+lesson.required.join(" · ")}</>:result?<><CircleAlert/>{result}</>:play?"Saved locally":null}
 </div>
 <div className="footerActions">{play&&<button className="primary" onClick={()=>frame.current?.querySelector<HTMLButtonElement>('[aria-label="Copy snippet"]')?.click()}>Copy code</button>}
 {index>0&&<button className="back" onClick={previous}><ArrowLeft/>Previous</button>}
 {!play&&<button className="primary" onClick={check}>{ok?(index===total-1?"Finish":"Next lesson"):practice?"Compare result":debug?"Run checks":"Check answer"}{ok?<ArrowRight/>:<CornerDownLeft/>}</button>}
 </div>
 </footer></main>
}
