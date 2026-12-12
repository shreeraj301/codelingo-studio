import {ArrowRight, CircleCheck} from "lucide-react";
import type {Module} from "@/lib/lessons";
export function ClearedScreen({module,nextLabel,onNext}:{module:Module;nextLabel:string;onNext:()=>void}){
 return <main className="wrap cleared">
   <CircleCheck size={60} color="#14845e"/>
   <div className="eyebrow">Module {module.index} complete</div>
   <h1>{module.index==="03"?"All 11 lessons complete":module.title}</h1>
   <p>{module.clear}</p>
   <div className="recap">{module.lessons.map(l=><code key={l.id}>{l.kicker}</code>)}</div>
   <button className="primary" onClick={onNext}>{nextLabel}<ArrowRight/></button>
 </main>
}
