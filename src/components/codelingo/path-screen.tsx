import {ArrowRight, Check, LockKeyhole, Layers, MousePointer2, GitFork} from "lucide-react";
import { MODULES,lessonState,allLessons,type Lesson } from "@/lib/lessons";

export function PathScreen({completed,onOpen}:{completed:string[];onOpen:(lesson:Lesson)=>void}){
 const current=allLessons().find(l=>!completed.includes(l.id));
 return <main className="wrap path">
   <div className="eyebrow">Course map <span>/</span> {completed.length} of 11 complete</div>
   <h1>{current?"Code for designers":"Course complete"}</h1>
   <p className="task">Style a button, build a workshop card and decide when to show a warning.</p>
   <button className="primary" onClick={()=>onOpen(current??MODULES[0].lessons[0])}>{!current?"Practice again":completed.length?"Resume":"Start course"}<ArrowRight/></button>
   {MODULES.map((m,i)=>{
     const Icon=[MousePointer2, Layers, GitFork][i];
     return <section key={m.id} className={"chapter m"+i}>
      <div><div className="stamp"><Icon size={32}/></div><div className="eyebrow">Module {m.index}</div><h2>{m.title}</h2><p>{m.blurb}</p></div>
      <div>{m.lessons.map((l,n)=>{
       const state=lessonState(l.id,completed);
       return <button key={l.id} disabled={state==="locked"} className={state} onClick={()=>onOpen(l)}>
        <span>0{n+1}</span>{l.title}{state==="locked"?<LockKeyhole/>:state==="current"?<ArrowRight/>:<Check/>}
       </button>
      })}</div>
     </section>
   })}
 </main>
}
