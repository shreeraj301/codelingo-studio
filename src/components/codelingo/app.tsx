import {useEffect,useState,useRef} from "react";
import {BookOpen,Blocks,Bug,SquareTerminal,ChevronRight,PanelLeft,Check,Search,Sun,Moon,Volume2,VolumeX,SlidersHorizontal,Keyboard,ArrowRight,Expand,Shrink,Menu as Bars} from "lucide-react";
import {useProgress} from "@/lib/progress";
import {MODULES, moduleOf} from "@/lib/lessons";
import {chapters,lessons,extras,modes,save,saved,type Mode} from "./studio-data";
import {Modal,Menu,Palette,Tool} from "./controls";
import {LessonScreen} from "./lesson-screen";

const icons=[BookOpen,Blocks,Bug,SquareTerminal];
const course=(mode:Mode)=>mode==="Learn"?lessons:extras[mode];
type Dialog="nav"|"palette"|"settings"|"done"|"help"|"";
export function App(){
 const {completed,muted,toggleMute}=useProgress();
 const [ready,setReady]=useState(false),[mode,setMode]=useState<Mode>("Learn"),[index,setIndex]=useState(0);
 const [expanded,expand]=useState([0]),[dark,theme]=useState(false),[closed,collapse]=useState(false),[focus,focusMode]=useState(false);
 const [modal,show]=useState<Dialog>("");
 const [finished,setFinished]=useState<string[]>([]);
 const history=useRef<Record<string,number>>({});
 const items=course(mode),lesson=items[index]||items[0],mod=moduleOf(lesson.id),chapter=Number(mod.index)-1;
 const go=(m:Mode,i=history.current[m]??0)=>{
   const n=course(m)[i]?i:0;
   setMode(m);setIndex(n);history.current[m]=n;
   if(m==="Learn")expand([Number(moduleOf(lessons[n].id).index)-1]);
   show("");window.scrollTo(0,0);
   save("place",[m,n]);
 };
 useEffect(()=>{
   void Promise.resolve(useProgress.persist.rehydrate()).then(()=>{
    const done=useProgress.getState().completed;
    const [m,n]=saved<[Mode,number]>("place",["Learn",Math.max(0,lessons.findIndex(l=>!done.includes(l.id)))]);
    history.current.Learn=Math.max(0,lessons.findIndex(l=>!done.includes(l.id)));
    if(modes.includes(m))go(m,m==="Learn"&&done.includes(lessons[n]?.id)&&done.length<lessons.length?history.current.Learn:n);
    theme(saved("dark",false));collapse(saved("closed",false));setFinished(saved("finished",[]));setReady(true);
   });
 },[]);
 function toggleTheme(){theme(!dark);save("dark",!dark)}
 function sidebar(){collapse(!closed);save("closed",!closed)}
 useEffect(()=>{
  function key(e:KeyboardEvent){
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();show(modal==="palette"?"":"palette");return}
   if(modal)return;
   if(e.key==="Escape"&&focus&&!document.querySelector(":popover-open"))focusMode(false);
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="b"){e.preventDefault();sidebar()}
   if(e.key==="?"&&!["INPUT","TEXTAREA"].includes((e.target as HTMLElement).tagName))show("help");
  }
  document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key)
 });
 if(!ready)return <div aria-busy="true"/>;
 const close=()=>show("");
 const nav=<nav aria-label="Workspace">
 <div className="brand"><img alt="" width="28" height="28" src="/favicon.svg"/>CodeLingo</div>
 <div className="modes">{modes.map((m,i)=>{const Icon=icons[i];return <button key={m} aria-current={m===mode?"page":undefined} onClick={()=>go(m)}><Icon/>{m}</button>})}</div>
 <div className="sectionName">{mode==="Learn"?"Curriculum":mode==="Playground"?"Components":"Exercises"}<button aria-label="Search curriculum" onClick={()=>show("palette")}><Search/></button></div>
 <div className="courseOutline">{(mode==="Learn"?MODULES:[mod]).map((m,i)=>{
   const group=mode==="Learn"?items.filter(l=>moduleOf(l.id)===m):items;
   return <div key={m.id}>
   {mode==="Learn"&&<button className="chapter" aria-expanded={expanded.includes(i)} onClick={()=>expand(expanded.includes(i)?expanded.filter(j=>j!==i):[...expanded,i])}>
     <ChevronRight/>{chapters[i]}<small>{group.filter(l=>completed.includes(l.id)).length}/{group.length}</small>
   </button>}
   {(mode!=="Learn"||expanded.includes(i))&&<div className="sub">{group.map(l=>{
    const n=items.indexOf(l),done=mode==="Learn"?completed.includes(l.id):finished.includes(mode+n);
    return <button key={l.id} aria-current={index===n?"step":undefined} onClick={()=>go(mode,n)}><i>{done&&<Check/>}</i>{l.title}</button>
   })}</div>}
   </div>
 })}</div>
 <div className="railBottom"><div className="progressTitle">Course progress <span>{completed.length} / 11</span></div>
 <div className="meter">{lessons.map(l=><i key={l.id} data-done={completed.includes(l.id)}/>)}</div>
 <button onClick={()=>show("settings")}><SlidersHorizontal/>Preferences</button></div>
 </nav>;
 const commands=[...modes.map((m,i)=>{const Icon=icons[i];return {label:m,icon:<Icon/>,run:()=>go(m),extra:"Mode"}}),
 ...lessons.map((l,i)=>({label:l.title,run:()=>go("Learn",i),extra:chapters[Number(moduleOf(l.id).index)-1]})),
 {label:"Toggle theme",run:toggleTheme,extra:"Appearance"},{label:"Focus mode",run:()=>focusMode(!focus),extra:"Workspace"},
 {label:"Keyboard shortcuts",run:()=>show("help"),extra:"?"}];
 return <div className={"studio"+(dark?" dark":"")+(closed||focus?" folded":"")}>
 <aside>{nav}</aside>
 <div className="mainColumn">
 <header className="topbar">
  <div className="desktop"><Tool title="Toggle sidebar" click={sidebar}><PanelLeft/></Tool></div>
  <div className="compact"><Tool title="Navigation" click={()=>show("nav")}><Bars/></Tool></div>
  <span className="crumb">{mode}</span><span className="slash">/</span>
  <Menu label="Select lesson" items={items.map((l,i)=>({label:l.title,selected:i===index,run:()=>go(mode,i)}))}>
   {mode==="Learn"?chapters[chapter]:lesson.title}
  </Menu>
  <div className="actions">
   <button className="command" aria-label="Quick search" onClick={()=>show("palette")}><Search/><span>Search</span><kbd>Ctrl K</kbd></button>
   <Tool title={muted?"Enable sound":"Mute sound"} click={toggleMute}>{muted?<VolumeX/>:<Volume2/>}</Tool>
   <Tool title={dark?"Light theme":"Dark theme"} click={toggleTheme}>{dark?<Sun/>:<Moon/>}</Tool>
   <div className="desktop"><Tool title={focus?"Exit focus":"Focus mode"} click={()=>focusMode(!focus)}>{focus?<Shrink/>:<Expand/>}</Tool></div>
  </div>
 </header>
 <LessonScreen key={mode+index} lesson={lesson} mode={mode} index={index} total={items.length} previous={()=>go(mode,index-1)}
  finish={()=>{
    const next=[...new Set([...finished,mode+index])];setFinished(next);save("finished",next);
    if(mode==="Learn")useProgress.getState().completeLesson(lesson.id,lesson.xp);
  }}
  advance={()=>{
    if(index===items.length-1||(mode==="Learn"&&moduleOf(items[index+1].id)!==mod))show("done");
    else go(mode,index+1)
  }}/>
 </div>
 {modal==="nav"&&<Modal title="Navigation" kind="drawer" close={close}>{nav}</Modal>}
 {modal==="palette"&&<Palette items={commands} close={close}/>}
 {modal==="settings"&&<Modal title="Preferences" close={close}><div className="preferences">
 <button onClick={toggleTheme}><Moon/>Dark theme<span>{dark?"On":"Off"}</span></button>
 <button onClick={toggleMute}><Volume2/>Lesson sounds<span>{muted?"Off":"On"}</span></button>
 <button onClick={()=>show("help")}><Keyboard/>Keyboard shortcuts<ChevronRight/></button></div></Modal>}
 {modal==="help"&&<Modal title="Keyboard shortcuts" close={close}><div className="preferences">{["Search|Ctrl / ⌘ K","Sidebar|Ctrl / ⌘ B","Check code|Enter","Undo edit|Ctrl / ⌘ Z","Redo edit|Ctrl / ⌘ Shift Z","Close panel|Esc"].map(s=><p key={s}>{s.split("|")[0]}<kbd>{s.split("|")[1]}</kbd></p>)}</div></Modal>}
 {modal==="done"&&<Modal title="Progress saved" close={close}>
 <div className="milestone"><h2>{mode==="Learn"&&completed.length===11?"Course complete":lesson.title+" complete"}</h2>
 <p>{mode==="Learn"?completed.length+" of 11 lessons complete. You can revisit any lesson in the curriculum.":"Your work is saved on this device."}</p>
 <button className="primary" onClick={()=>index+1<items.length?go(mode,index+1):mode==="Learn"&&completed.length<11?go("Learn",lessons.findIndex(l=>!completed.includes(l.id))):go(modes[modes.indexOf(mode)+1],0)}>
 {items[index+1]?.title??(mode==="Learn"&&completed.length<11?"Next unfinished lesson":modes[modes.indexOf(mode)+1])}<ArrowRight/></button></div></Modal>}
 </div>
}