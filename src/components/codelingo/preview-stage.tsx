import {useState} from "react";
import { Columns2, MountainSnow, Users } from "lucide-react";
import {branchLabel} from "@/lib/decide";
import {interpret, familyOf} from "@/lib/classes";
import type {Lesson} from "@/lib/lessons";

function Landscape(){
 return <svg className="land" viewBox="0 0 600 380" preserveAspectRatio="none" aria-hidden="true">
  <defs>
   <linearGradient id="air" x2="0" y2="1"><stop stopColor="#bcdffb"/><stop offset=".6" stopColor="#fff2d6"/></linearGradient>
   <linearGradient id="lake" x2="0" y2="1"><stop stopColor="#a5d9e8"/><stop offset="1" stopColor="#347bb1"/></linearGradient>
   <path id="fir" d="M0 0l-4 14 2-1-5 11 3-1-6 13 4-1-7 15h26L6 35l4 1-6-13 3 1-5-11 2 1z"/>
  </defs>
  <path fill="url(#air)" d="M0 0h600v380H0z"/>

  <path fill="#fff" opacity=".72" d="M0 94l82-6 21 4 28-1 31 4H0zm357 50 106-6 43 2 52-7 42 2v10zm-315 4 145-9-29 6 64 3z"/>
  <path stroke="#315473" fill="none" strokeWidth="1.6" d="M84 94q6 0 9 5 3-5 10-5m-34-14q5 0 7 4 2-4 7-4m28 24q4 0 6 3 2-3 6-3"/>
  <path fill="#92b9de" d="M0 181l53-32 66 49 38-18 79 40 90-15 45 18 66-47 29 12 73-66 61 47v122H0z"/>
  <path fill="#f8f7ee" d="M397 207l40-31 29 12 73-66 56 44-47-24 15 27-27-23-41 43 9-20-37 29-29-15z"/>
  <path fill="#497eb8" d="M0 127l50 43 25-8 72 57 32-10 107 61 56-21 38-3 35-25 19-1 56-45 11 8 55-44 44-37v196H0z"/>
  <path fill="#deeff9" d="M0 127l50 43 25-8 72 57-65-38 11 17-28-20-17 4-19-22 10 21zm430 97 60-49 11 8 55-44 44-37-27 56 6-24-45 57 10-27-42 32-12-12z"/>
  <path fill="#285689" d="M0 176l82 45 38 4 94 42 60 12 65-13 66-3 68-31 52-5 75-53v120H0z"/>
  <path fill="url(#lake)" d="M0 278h600v102H0z"/>
  {Array.from({length:47},(_,i)=><path key={i} d={"M"+(i*139%560)+" "+(280+i*31%98)+"h"+(8+i*19%61)} stroke="#f8fcff" opacity=".48"/>)}
  <path fill="#163b64" d="M0 230l137 50 118 7L0 302zm600-17-109 57-121 20 230-6z"/>
  {[0,1].map(k=><g key={k} transform={k?"translate(600 15) scale(-1 1)":""}>
    {Array.from({length:62},(_,i)=>{const x=i*3;const h=(1-i/65)*(0.4+(i*17%29)/18);return <use key={i} href="#fir" transform={"translate("+x+" "+(261+0.25*x-50*h)+") scale("+h+")"} fill="#153658"/>})}
    <path fill="#153658" d="M0 243l96 31 99 33 59 5L0 333z"/>
    <path fill="#0c2641" d="M0 307l74 17 44 29 68 12 47 15H0z"/>
    {[0,14,38,56,82,108,126,149].map((x,i)=><use key={x} href="#fir" fill="#0c2641" transform={"translate("+x+" "+(182+i*23+(i%2)*38)+") scale("+(3.4-i*.37)+")"}/>)}
   </g>)}
 </svg>
}

export function PreviewStage({lesson,value,focus}:{lesson:Lesson;value:string;focus:string}){
 const [comparison,compare]=useState<string|null>(null);
 const original=comparison===value;
 const current=original?lesson.initial:value;
 const style=interpret(current).style;
 const family=familyOf(focus);
 const spec=lesson.decide;
 return <section className="preview panel" aria-label="Live preview">
  <div className="bar"><span><i className="live"/>{original?"Original":"Live preview"}</span>
  <button aria-pressed={original} onClick={()=>compare(original?null:value)}><Columns2 size={16}/>{original?"Show edits":"Compare"}</button></div>
  <div className={"scene "+lesson.scene} data-family={family}>
    <Landscape/><i className="sun" aria-hidden="true"/>
    {lesson.scene==="cta"?<div className="poster">
     <small><MountainSnow size={20}/> Northwind</small>
     <h2>Into the Alps</h2>
     <div className="sample" style={style}>Book a trip</div>
    </div>:spec?<div className="events">{spec.seats.map(seats=>{
      const result=branchLabel({...spec,value:current,seats});
      return <div key={seats} className="ticket"><small><Users size={15}/>{seats} seats left</small><strong>Alpine workshop</strong><span className={result.tone}>{result.understood?result.label||"No label":"Check condition"}</span></div>
    })}</div>:<div className="sample workshop" style={style}><small>Workshop</small><strong>Alpine workshop</strong><span>Thu · 12 seats</span>{lesson.scene==="card"&&<b>Save a seat</b>}</div>}
  </div>
 </section>
}
