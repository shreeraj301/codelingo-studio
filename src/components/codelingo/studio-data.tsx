import { allLessons, type Lesson } from "@/lib/lessons";
import { familyOf, interpret, tokenize, toggleToken } from "@/lib/classes";

export const modes = ["Learn","Practice","Debug","Playground"] as const;
export type Mode = typeof modes[number];
export const chapters = ["Buttons", "Cards & layout", "Conditional logic"];
const copy = [
 ["Button colors","Set the button background to `bg-blue-600` and the label to `text-white`.","Background utilities start with bg-. Text color and font size both use text-, but they control different properties."],
 ["Padding","Give the button 24 px on both sides and 12 px above and below the label.","In this scale, each unit is 4 px. Use px for the horizontal axis and py for the vertical axis."],
 ["Corner radius","Round the button corners to 8 px with `rounded-lg`.","Radius controls the curve at each corner. Compare the large radius with a pill shape."],
 ["Type scale","Make the label 18 px and bold with `text-lg` and `font-bold`.","A font size changes the height of the letters. A weight changes the thickness of each stroke."],
 ["Build a call to action","Create a blue pill with bold white uppercase text, wide tracking and 32 × 16 px padding.","Apply each property separately. Use the target view to check the label and silhouette."],
 ["Card surface","Give the plan a white surface, dark slate text and a 16 px corner radius.","Use slate-900 for high contrast. The 2xl radius is twice the size of lg."],
 ["Inner spacing","Add 24 px of space inside all four edges of the account panel.","A single p utility sets padding on every side. Each step on this scale adds 4 px."],
 ["Stack and gap","Arrange the settings vertically with 16 px between rows.","Enable flexbox first. Then set the direction to column and the gap to four units."],
 ["A condition","Show “Almost full” when fewer than three seats remain.","Compare seats with 3 using the less-than operator. The condition should be true for two seats."],
 ["The alternative","Set the label to “Open” when at least three seats remain.","When the condition is false, the else branch runs. Change the text inside the quotes."],
 ["Test both branches","Warn below three seats. All other workshops should show “Open”.","Check both examples. Equality with 2 misses the case where one seat remains."],
];
export const lessons=allLessons().map((l,i)=>({...l,title:copy[i][0],instruction:copy[i][1],hint:copy[i][2]}));
export const labels=["Open workspace","New project","Add to library","Upgrade plan","Get started"];
export const extras:Record<Exclude<Mode,"Learn">,Lesson[]>={
 Practice:[1,2,4,7].map((i,j)=>({...lessons[i],title:["Match the spacing","Match the shape","Rebuild the button","Match the layout"][j],instruction:"Switch between Target and Yours. Match the highlighted component using the available properties."})),
 Debug:[{...lessons[0],title:"A conflicting style",initial:"px-6 py-3 rounded-lg bg-blue-600 text-white bg-rose-500",instruction:"The button should be blue with white text. Find the class overriding its fill and remove it."},
 {...lessons[7],title:"A broken stack",initial:"bg-white text-slate-900 rounded-2xl p-6 flex flex-row gap-0",instruction:"The settings are crowded into one row. Stack them with a 16 px gap."},
 {...lessons[10],title:"A false warning",instruction:"All workshops say “Almost full”. Fix the condition so it only appears below three seats."}],
 Playground:[0,5,7,10].map((i,j)=>({...lessons[i],title:["Button","Plan card","Settings list","Booking logic"][j],initial:["bg-slate-900 text-white px-6 py-3 rounded-lg font-medium","bg-white text-slate-900 p-6 rounded-2xl","flex flex-col gap-4 bg-white text-slate-900 rounded-lg p-6","seats < 3"][j],instruction:"Experiment with the code or inspect the preview. Your edits stay in this browser."}))
};
export const titles:Record<string,string>={bg:"Background",text:"Text color",px:"Horizontal padding",py:"Vertical padding",p:"Padding",rounded:"Corner radius",size:"Font size",weight:"Font weight",gap:"Gap",direction:"Direction",display:"Layout",tracking:"Tracking",transform:"Letter case",shadow:"Shadow",width:"Width",items:"Alignment",justify:"Distribution",logic:"Expression"};
export function describe(t:string){
 const family=familyOf(t)||"logic",style=interpret(t).style;
 let v=Object.values(style)[0]||t;
 if(v.endsWith("rem"))v=parseFloat(v)*16+" px";
 if(v==="9999px")v="Pill";
 if(v.startsWith("#"))v=v.toUpperCase();
 if(family==="shadow")v=t;
 return {family,name:titles[family]||family,v};
}
export function replaceClass(line:string,t:string){
 const family=familyOf(t);
 const rest=tokenize(line).filter(s=>familyOf(s)!==family);
 if(!tokenize(line).some(s=>familyOf(s)===family))return [...rest,t].join(" ");
 if(tokenize(line).includes(t))return [...rest,t].join(" ");
 return toggleToken(line,t);
}
export const solution=(l:Lesson)=>l.decide?l.required[0]:l.required.reduce(replaceClass,l.initial);
export function saved<T>(key:string,fallback:T):T{
 try{return JSON.parse(localStorage.getItem("studio."+key)??"null")??fallback}catch{return fallback}
}
export function save(key:string,value:unknown){
 try{localStorage.setItem("studio."+key,JSON.stringify(value))}catch{/* In private browsing, keep the current session usable. */}
}
