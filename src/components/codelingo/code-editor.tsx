import {useState,useRef,useEffect} from "react";
import {Code2,Check,Copy,Undo2,Redo2,RotateCcw,Pencil,Minus} from "lucide-react";
import {tokenize,interpret,familyOf,supportedClasses} from "@/lib/classes";
import {labels,lessons,describe,titles} from "./studio-data";
import type {Lesson} from "@/lib/lessons";
import {Tool,Menu,Modal} from "./controls";

type Props={
 lesson:Lesson; line:string;active:string; shown:string; hover:(s:string)=>void;select:(s:string)=>void;
 edit:(s:string)=>void;pick:(t:string)=>void;check:()=>void;undo?:()=>void;redo?:()=>void;reset:()=>void;play:boolean
};
export function CodeEditor({lesson,line,active,shown,hover,select,edit,pick,check,undo,redo,reset,play}:Props){
 const [typing,type]=useState(false),[copied,copyState]=useState(""),[selected,choose]=useState("bg");
 const [context,setContext]=useState("");
 const input=useRef<HTMLTextAreaElement>(null);
 const n=lessons.findIndex(l=>l.id===lesson.id),spec=lesson.snippet;
 const tag=n<5?"button":"section";
 const content=[labels[n]||"",...(n===5?["Studio plan","$24 / month","Unlimited projects and exports"]:n===6?["MK","Mira Kapoor","Design lead · Forma"]:n===7?["Profile","Notifications","Security"]:[])].filter(Boolean);
 const code=spec?[...spec.before,spec.prefix+line+spec.suffix,...spec.after].join("\n"):
 '<'+tag+' class="'+line.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')+'">\n'+content.map(x=>"  "+(n>=5?"<span>"+x+"</span>":x)).join("\n")+'\n</'+tag+'>';
 const tokens=spec?[line]:tokenize(line);
 const family=spec?"logic":familyOf(active)??(play?selected:familyOf(lesson.required[0])||selected);
 const choices=play&&!spec?supportedClasses.filter(t=>familyOf(t)===family):lesson.shelf;
 const colors=n===0&&!play;
 const slider=["px","py","p","gap","rounded","size","weight"].includes(family)?supportedClasses.filter(t=>familyOf(t)===family):[];
 const value=tokens.find(t=>familyOf(t)===family);
  useEffect(()=>{if(typing){input.current?.focus();input.current?.select()}},[typing]);
 useEffect(()=>{if(!copied)return;const t=setTimeout(()=>copyState(""),1800);return()=>clearTimeout(t)},[copied]);
 async function copy(){
   try{await navigator.clipboard.writeText(code);copyState("Copied")}
   catch{type(true);copyState("Select and copy")}
 }
 const area=<textarea aria-label="Edit code" rows={Math.max(2,Math.ceil(line.length/35))} ref={input} value={line} autoFocus autoComplete="off" spellCheck={false} autoCapitalize="none" onSelect={e=>setCaret(e.currentTarget.selectionStart)} onChange={e=>edit(e.target.value.replace(/[\r\n]/g," "))} onKeyDown={e=>{
   if(e.key==="Escape"){e.stopPropagation();type(false)}
   if(e.key==="Enter"&&!e.nativeEvent.isComposing){e.preventDefault();type(false);if(!play)check()}
 }}/>;
 const [caret,setCaret]=useState(line.length);const partial=line.slice(0,caret).split(/\s+/).pop()||"";
 const suggestions=typing&&!spec&&partial?supportedClasses.filter(t=>t.startsWith(partial)&&t!==partial).slice(0,4):[];
 const parts=typing?<>{area}{suggestions.length>0&&<span className="suggest">{suggestions.map(t=><button key={t} onClick={()=>{const i=input.current?.selectionStart??line.length;edit(line.slice(0,i-partial.length)+t+line.slice(i).replace(/^\S*/,""));type(false);select(t)}}>{t}</button>)}</span>}</>:<span className={"tokenLine"+(!spec&&tokens.length===6?" six":"")}>{tokens.map((t,i)=><button key={i} className={t===shown?"lit":""} onClick={()=>{hover("");select(t===active?"":t);choose(familyOf(t)||selected)}} onMouseEnter={()=>hover(t)} onMouseLeave={()=>hover("")} onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))hover(t)}} onBlur={()=>hover("")} onDoubleClick={()=>type(true)} onContextMenu={e=>{e.preventDefault();select(t);setContext(t)}}>{t||"Edit"}</button>)}</span>;
 const rows=spec?[...spec.before,<span>{spec.prefix}{parts}{spec.suffix}</span>,...spec.after]:
 [<span><em>&lt;{tag}</em></span>,<span>  <b>class</b>=&quot;</span>,parts,<span>  &quot;<em>&gt;</em></span>,
 ...content.map(x=><span>  {n>=5&&<em>&lt;span&gt;</em>}{x}{n>=5&&<em>&lt;/span&gt;</em>}</span>),<em>&lt;/{tag}&gt;</em>];
 return <section className="pane editor">
 <div className="bar"><strong><Code2/>{lesson.file}</strong>
 <div className="actions">
 <span className="mobileEdit"><Tool title={typing?"Done":"Edit code"} click={()=>type(!typing)}>{typing?<Check/>:<Pencil/>}</Tool></span><Tool title="Undo" click={()=>undo?.()} disabled={!undo}><Undo2/></Tool>
 <Tool title="Redo" click={()=>redo?.()} disabled={!redo}><Redo2/></Tool>
 <Tool title="Reset" click={()=>{type(false);reset()}}><RotateCcw/></Tool>
 <Tool title="Copy snippet" click={copy}>{copied==="Copied"?<Check/>:<Copy/>}</Tool>
 </div></div>
 {context&&<Modal title={context} close={()=>setContext("")} kind="contextDialog"><div className="preferences">
 <button onClick={()=>{select(context);setContext("")}}>Inspect property</button>
 <button onClick={()=>{type(true);setContext("")}}>Edit code</button>
 {!spec&&<button onClick={()=>{edit(tokens.filter(t=>t!==context).join(" "));setContext("")}}>Remove class</button>}
 </div></Modal>}
 <div className="codeBody" onDoubleClick={e=>{if((e.target as HTMLElement).closest(".editable"))type(true)}}>
 {rows.map((row,i)=><div key={i} className={"codeLine"+(i===(spec?.before.length??2)?" editable":"")}><i>{i+1}</i><div>{row}</div></div>)}
 <div className="editTools"><button onClick={()=>type(!typing)}>{typing?<Check/>:<Pencil/>}{typing?"Done":"Edit code"}</button>
 <span aria-live="polite">{copied||(!spec&&interpret(line).unknown.length?"Unsupported utility":"")}</span></div>
 </div>
 <div className={"properties"+(colors?" colorPanel":"")}>
 <div className="propertyHead">
 {play&&!spec?<Menu label="Choose property" items={Object.keys(titles).filter(f=>supportedClasses.some(t=>familyOf(t)===f)).map(f=>({label:titles[f],selected:family===f,run:()=>{choose(f);select(tokens.find(t=>familyOf(t)===f)||"")}}))}>{titles[family]}</Menu>:<strong>{spec?"Expressions":n===0?"Colors":n===1?"Padding":n===2?"Radius":n===3?"Typography":n===7?"Layout":"Properties"}</strong>}
 {active&&!spec&&tokens.includes(active)&&<button aria-label="Remove selected class" onClick={()=>edit(tokens.filter(t=>t!==active).join(" "))}><Minus/>Remove</button>}
 </div>
 <div className={"chips"+(n===0&&!play?" swatches":"")}>{colors&&<><span className="familyLabel">Background<code>{tokens.filter(t=>familyOf(t)==="bg").at(-1)||"None"}</code></span><span className="familyLabel">Text<code>{tokens.filter(t=>familyOf(t)==="text").at(-1)||"None"}</code></span></>}{choices.map(t=>{
  const {style}=interpret(t);
  const color=style.backgroundColor||style.color;
  return <button key={t} title={t} aria-label={t} data-family={familyOf(t)} aria-pressed={tokens.includes(t)} onClick={()=>{type(false);pick(t)}} onMouseEnter={()=>{if(tokens.includes(t))hover(t)}} onMouseLeave={()=>hover("")}>
    {color&&<i style={{backgroundColor:color}}/>}{familyOf(t)==="rounded"&&<i className="radiusIcon" style={{borderTopRightRadius:style.borderRadius}}/>}<span>{t}</span>
  </button>
 })}</div>
 {!!slider.length&&value&&<label className="slider">{titles[family]}<input aria-label={titles[family]} type="range" min={0} max={slider.length-1} value={slider.indexOf(value)} onChange={e=>pick(slider[+e.target.value])}/><code>{describe(value).v}</code></label>}
 </div></section>
}
