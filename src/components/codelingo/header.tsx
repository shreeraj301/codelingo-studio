import { BookOpen, Heart, Volume2, VolumeX, Zap } from "lucide-react";
import { moduleOf, allLessons, type Lesson } from "@/lib/lessons";
import { useProgress } from "@/lib/progress";

type Props = {lesson: Lesson | null; pct: number; label: string; showBack: boolean; onTrack: () => void};

export function Header({lesson,pct,label,showBack,onTrack}:Props) {
  const {hearts, maxHearts, muted, toggleMute, xp, completed} = useProgress();
  const lessons = lesson ? moduleOf(lesson.id).lessons : allLessons();
  return <header className="top"><div className="wrap toolbar">
    <div className="brandGroup"><button className="brand" onClick={onTrack} aria-label="CodeLingo course map"><img src="/favicon.svg" alt="" width="32" height="32"/>CodeLingo</button>
    {showBack && <button className="track" onClick={onTrack} aria-label="Course map"><BookOpen size={17}/><span>Course map</span></button>}</div>
    <div className="meter" role="progressbar" aria-label={label} aria-valuenow={pct}>
      {lessons.map(l=><i key={l.id} className={completed.includes(l.id)?"done":lesson?.id===l.id?"now":""}/>)}
      <span>{lesson ? (lessons.indexOf(lesson)+1)+" / "+lessons.length : pct+"%"}</span>
    </div>
    <div className="stats"><span><Zap size={17} fill="#ffbd35" stroke="#bb7700"/>{xp} XP</span>
    <span aria-label={hearts+" of "+maxHearts+" hearts"}><Heart size={17} fill="#fa646b" stroke="#dd414a"/>{hearts}</span>
    <button className="icon" aria-label="Mute sound" aria-pressed={muted} onClick={toggleMute}>{muted?<VolumeX/>:<Volume2/>}</button></div>
  </div></header>
}
