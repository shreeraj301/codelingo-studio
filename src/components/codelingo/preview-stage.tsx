import {useState,type CSSProperties} from "react";
import {ArrowUpRight,ChevronRight,Monitor,Smartphone,Tablet,Maximize2,SquareMousePointer,Check,Layers,Plus,ArrowDown,ArrowRight} from "lucide-react";
import {branchLabel} from "@/lib/decide";
import {familyOf,interpret,tokenize} from "@/lib/classes";
import type {Lesson} from "@/lib/lessons";
import {labels,lessons,describe} from "./studio-data";
import {Menu,Modal,Tool} from "./controls";

function Print(){
 return <svg className="print" viewBox="0 0 360 116" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <rect width="360" height="116" fill="#ff7946"/>
 <circle cx="268" cy="37" r="17" fill="#ffe9c9"/>
 {Array.from({length:48},(_,i)=><path key={i} d={"M -8 "+(13+2.33*i)+" C 48 "+(121+i*1.5)+" 91 "+(-94+i*2.7)+" 186 "+(38+i*2.15)+" S 290 "+(154-i*.2)+" 370 "+(8+i*3.1)} fill="none" stroke="#381b16" strokeWidth={.9+i*.027}/>)}
 </svg>
}
type SceneProps={lesson:Lesson;line:string;active:string;select:(token:string)=>void};
function Scene({lesson,line,active,select}:SceneProps){
 const n=lessons.findIndex(l=>l.id===lesson.id),spec=lesson.decide;
 const {style}=interpret(line);
 const prop=familyOf(active);
 const tokens=tokenize(line);
 function inspect(){
   const at=tokens.indexOf(active);
   select(spec?line:tokens[(at+1)%tokens.length]||"");
 }
 const badge=describe(active);
 const guides=active&&prop&&<span className="guides" aria-hidden="true" data-prop={prop} data-token={active}>
   <span className="dimension">{badge.v}</span>
   {(prop==="px"||prop==="py"||prop==="p")&&<><i/><i/></>}
   {prop==="direction"||prop==="display"?style.flexDirection==="column"?<ArrowDown/>:<ArrowRight/>:null}
 </span>;
 const targetProps={onClick:inspect,title:"Select to cycle through properties","aria-label":"Inspect preview element",style:{...style,"--measure":badge.v.replace(" px","px")} as CSSProperties};
 if(spec)return <div className="tickets">{spec.seats.map((seats,i)=>{
   const result=branchLabel({...spec,value:line,seats});
   return <button className="ticket" key={seats} onClick={inspect}><span className="date"><small>OCT</small>{i?24:17}</span><span><b>Type workshop</b><small>{seats} seats left</small></span>
   <em className={result.tone}>{result.understood?result.label||"No label":"Invalid"}</em></button>
 })}</div>;
 if(n>=5)return <button {...targetProps} className={"sample cardSample scene"+n}>
   {n===5?<><small>STUDIO PLAN</small><b>$24 <small>/ month</small></b><span>Unlimited projects and exports</span></>:n===6?<><span className="avatar">MK</span><b>Mira Kapoor</b><span>Design lead · Forma</span></>:["Profile","Notifications","Security"].map(x=><span className="setting" key={x}>{x}<ChevronRight size={14}/></span>)}{guides}
 </button>;
 const action=<button {...targetProps} className="sample ctaSample">{n===1&&<Plus size={15}/>}{labels[n]}{n===0&&<ArrowUpRight size={16}/>}{guides}</button>;
 if(n===1)return <div className="artifact toolsExample"><Layers/><b>Projects</b>{action}</div>;
 if(n===2)return <div className="artifact libraryExample"><Print/><div><b>Contour studies</b><small>Vector collection · 24 assets</small></div>{action}</div>;
 if(n===3)return <div className="artifact priceExample"><small>PRO PLAN</small><b>$24 <small>/ month</small></b><p><Check/>Unlimited projects</p><p><Check/>Shared libraries</p>{action}</div>;
 return <div className={"artifact invitation example"+n}>
   <Print/>
   <div className="invitationText"><b>{n===4?"Design together.":"Your workspace is ready"}</b>
   <p>{n===4?"Start your first project in Forma.":"You’ve joined Forma as an editor."}</p>{action}</div>
 </div>
}

type Props=SceneProps&{other:string;compare:boolean;toggle:()=>void;practice:boolean};
export function PreviewStage({lesson,line,active,select,other,compare,toggle,practice}:Props){
 const [width,size]=useState(0),[full,expand]=useState(false);
 const devices=["Fit","Tablet","Mobile"],icons=[Monitor,Tablet,Smartphone];
 const Device=icons[width];
 const view=<div className={"canvas "+(lesson.scene==="card"||lesson.scene==="stack"?"onSlate":"")}>
 <div className="viewport" style={{maxWidth:width?[0,768,360][width]:"100%"}}>
 <Scene lesson={lesson} line={compare?other:line} active={compare?"":active} select={compare?toggle:select}/>
 </div></div>;
 const controls=<>
  <div className="switcher"><button aria-pressed={!compare} onClick={()=>compare&&toggle()}>{practice?"Yours":"Live"}</button>
  <button aria-pressed={compare} onClick={()=>!compare&&toggle()}>{practice?"Target":"Before"}</button></div>
  <Menu label="Preview size" align="right" items={devices.map((d,i)=>{const Icon=icons[i];return {label:d,extra:["","768 px","360 px"][i],icon:<Icon/>,selected:i===width,run:()=>{size(i);if(i===1)expand(true)}}})}><Device/></Menu>
 </>;
 const info=describe(active);
 return <section className="preview pane">
 <div className="bar"><strong><span className="liveDot"/>Preview</strong><div className="actions">{controls}<Tool title="Expand preview" click={()=>expand(true)}><Maximize2/></Tool></div></div>
 {view}
 <div className="inspectLine" aria-live="polite"><SquareMousePointer/>
 {compare?"Viewing the reference":active?<><span>{info.name}</span><code>{active}</code><b className="inspectorLabel">{info.v.startsWith("#")&&<i style={{background:info.v}}/>}{info.v}</b></>:"Select an element to inspect its code"}</div>
 {full&&<Modal title="Preview" close={()=>expand(false)} kind="full"><div className="actions">{controls}</div>{view}</Modal>}
 </section>
}