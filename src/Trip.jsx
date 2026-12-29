import { useState } from "react";
import Thumbs from "./Thumbs";
import { SEASONS } from "./data";
import { build } from "./style";

const MOODS=[["Day out","Casual"],["Dinner out","Party"],["Exploring","Travel"]];
const EXTRAS=["Innerwear","Sleepwear","Toiletries","Sunscreen","Phone charger","ID and tickets"];
export default function Trip({items,trip,saveTrip}){
  const[dest,setDest]=useState("Goa"),[days,setDays]=useState(5),[season,setSeason]=useState("Summer"),[showList,setList]=useState(false);
  const plan=ev=>{ev.preventDefault();const used=[],n=Math.min(14,Math.max(1,Number(days)||1));
    const out=Array.from({length:n},(_,d)=>{const[label,occ]=d===0?["Arrival","Travel"]:d===n-1?["Heading home","Travel"]:MOODS[(d-1)%3];
      const ids=build(items,{occ,season:season==="All season"?"":season,avoid:used}).map(i=>i.id);used.push(...ids);return{label,ids};});
    saveTrip({id:"current",dest,days:out,packed:[]});};
  const byId=x=>x.map(id=>items.find(i=>i.id===id)).filter(Boolean);
  const pieces=trip?byId([...new Set(trip.days.flatMap(d=>d.ids))]):[];
  const tick=k=>saveTrip({...trip,packed:trip.packed.includes(k)?trip.packed.filter(x=>x!==k):[...trip.packed,k]});
  return<section className="space-y-4 py-4">
    <h2 className="font-display text-3xl italic">Pack for a trip</h2>
    <form onSubmit={plan} className="grid gap-2 sm:grid-cols-4">
      <label>Destination<input required className="field" value={dest} onChange={ev=>setDest(ev.target.value)}/></label>
      <label>Days<input type="number" min="1" max="14" className="field" value={days} onChange={ev=>setDays(ev.target.value)}/></label>
      <label>Season<select className="field" value={season} onChange={ev=>setSeason(ev.target.value)}>{SEASONS.map(s=><option key={s}>{s}</option>)}</select></label>
      <button className="btn self-end">Plan outfits</button></form>
    {trip&&<>
      <div className="flex items-center justify-between gap-2"><h3 className="font-display text-2xl italic">{trip.dest}: {trip.days.length} days, {pieces.length} pieces</h3>
        <button className="chip" onClick={()=>setList(!showList)}>{showList?"Day by day":"Packing list"}</button></div>
      {showList?<ul className="space-y-2">{[...pieces.map(i=>[i.id,i.name]),...EXTRAS.map(x=>[x,x])].map(([k,name])=><li key={k}><label className={"flex gap-2 rounded-xl bg-white p-3 "+(trip.packed.includes(k)?"line-through opacity-60":"")}><input type="checkbox" checked={trip.packed.includes(k)} onChange={()=>tick(k)}/>{name}</label></li>)}</ul>
      :trip.days.map((d,n)=><div key={n} className="flex flex-col gap-2 border-t border-petal pt-3 sm:flex-row sm:items-center sm:justify-between"><p><span className="text-sm">Day {n+1}</span><br/><b>{d.label}</b></p><Thumbs list={byId(d.ids)}/></div>)}
    </>}
  </section>;
}
