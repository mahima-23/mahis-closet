import { useState } from "react";
import Thumbs from "./Thumbs";
import { PRESETS, read, build, note } from "./style";

export default function Stylist({items,looks,saveLook,removeLook,wear}){
  const[text,setText]=useState("Dinner with friends"),[ids,setIds]=useState([]);
  const byId=x=>x.map(id=>items.find(i=>i.id===id)).filter(Boolean),outfit=byId(ids);
  const go=t=>setIds(build(items,{...read(t),avoid:ids}).map(i=>i.id));
  return<section className="space-y-4 py-4">
    <h2 className="font-display text-3xl italic">Create an outfit</h2>
    <form className="flex gap-2" onSubmit={ev=>{ev.preventDefault();go(text);}}>
      <input className="field" aria-label="Describe the occasion" placeholder="Describe the occasion" value={text} onChange={ev=>setText(ev.target.value)}/>
      <button className="btn shrink-0">✨ Style me</button></form>
    <div className="flex gap-2 overflow-x-auto pb-1">{PRESETS.map(p=><button key={p} className={"chip "+(p===text?"on":"")} onClick={()=>{setText(p);go(p);}}>{p}</button>)}</div>
    {outfit.length>0&&<>
      <h3 className="font-display text-2xl italic">{outfit.slice(0,2).map(i=>i.name).join(" & ")}</h3>
      <p>{note(outfit)}</p><Thumbs list={outfit} big/>
      <div className="flex flex-wrap gap-2"><button className="btn" onClick={()=>go(text)}>Try another look</button>
        <button className="chip" onClick={()=>{saveLook({name:text||"My look",ids});setIds([]);}}>Save look</button>
        <button className="chip" onClick={()=>wear(outfit)}>Wore it today</button></div></>}
    <h3 className="font-display text-2xl italic">Saved looks</h3>
    {!looks.length&&<p>Style an outfit and save it to use in your planner.</p>}
    {looks.map(l=><div key={l.id} className="rounded-2xl bg-petal/40 p-3"><div className="mb-2 flex justify-between"><b>{l.name}</b><button className="text-rose" onClick={()=>removeLook(l.id)}>Delete</button></div><Thumbs list={byId(l.ids)}/></div>)}
  </section>;
}
