export function RichText({text,onCode}:{text:string;onCode?:(chunk:string)=>void}){
 return <>{text.split("\u0060").map((s,i)=>i%2 ? onCode ? <button key={i} className="inlineCode" onClick={()=>onCode(s)}>{s}</button> : <code key={i}>{s}</code> : s)}</>
}
