import { FileCode2, RotateCcw } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import type { Lesson } from "@/lib/lessons";
import { interpret } from "@/lib/classes";

type Props={lesson:Lesson; value:string; onChange:(v:string)=>void; onToggle:(v:string)=>void; onSubmit:()=>void; onFocusToken:(v:string)=>void};

export function CodeEditor({lesson,value,onChange,onToggle,onSubmit,onFocusToken}:Props){
 const ref=useRef<HTMLTextAreaElement>(null);
 const isButton=lesson.scene==="cta";
 const tag=isButton?"button":"section";
 const spec=lesson.snippet;
 const before=spec?.before??["<"+tag,'  class="'];
 const after=spec?.after??['  "> ',...(isButton?["  Book a trip"]:["  <h2>Alpine workshop</h2>","  <p>Thu · 12 seats</p>"]),"</"+tag+">"];
 useLayoutEffect(()=>{
   const area=ref.current!;
   function resize(){
     area.style.height="auto";
     area.style.height=area.scrollHeight+"px";
   }
   resize();
   const observer=new ResizeObserver(resize);
   observer.observe(area.parentElement!);
   return ()=>observer.disconnect();
 },[value]);
 const renderLine=(line:string,n:number)=><div className="codeRow" key={n}><i>{n}</i><span>{line.split(/(<\/?\w+|>|class|if\b|else\b|const\b|"[^"]*")/g).map((piece,i)=><span key={i} className={i%2?(piece.startsWith('"')?"str":piece==="class"?"attr":"tag"):""}>{piece}</span>)}</span></div>;
 return <section className="editor panel" aria-label="Code editor">
   <div className="bar"><span><FileCode2 size={17}/>{lesson.file}</span><button onClick={()=>onChange(lesson.initial)}><RotateCcw size={14}/>Reset</button></div>
   <div className="code">
     {before.map((s,i)=>renderLine(s,i+1))}
     <div className="codeRow edit"><i>{before.length+1}</i><div className={spec?"field logic":"field"}>
       {spec?.prefix}
       <textarea ref={ref} style={spec?{width:Math.max(1,value.length+0.2)+"ch"}:undefined} aria-label={spec?"Edit the missing code":"Edit Tailwind classes"} rows={1} spellCheck={false} autoCapitalize="off" autoComplete="off" autoCorrect="off" value={value} onChange={e=>onChange(e.target.value.replace(/[\r\n]+/g," "))} onKeyDown={e=>{if(e.key==="Enter"&&!e.nativeEvent.isComposing&&e.keyCode!==229){e.preventDefault();onSubmit()}}}/>
       {spec?.suffix}
     </div></div>
     {after.map((s,i)=>renderLine(s,before.length+i+2))}
   </div>
   <div className="choices"><div className="small">{spec?"Code options":"Class options"}</div><div className="tokens">
   {lesson.shelf.map(token=>{
    const {backgroundColor,color}=interpret(token).style;
    const active=spec?value.trim()===token:value.split(/\s+/).includes(token);
    return <button key={token} aria-pressed={active} onClick={()=>onToggle(token)} onMouseEnter={()=>onFocusToken(token)} onMouseLeave={()=>onFocusToken("")} onFocus={()=>onFocusToken(token)} onBlur={()=>onFocusToken("")}>
    {(backgroundColor||color)&&<i style={{backgroundColor:backgroundColor||color}}/>}{token}</button>
   })}</div></div>
 </section>
}
