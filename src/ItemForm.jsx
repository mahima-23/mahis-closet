import { useState } from "react";
import { CATEGORIES, OCCASIONS, SEASONS, art } from "./data";
import { COLORS } from "./style";
import { shrink, detectColor } from "./image";

export default function ItemForm({item,onSave,onDelete,onClose}){
  const[f,set]=useState(item);
  const bind=k=>({value:f[k],onChange:ev=>set({...f,[k]:ev.target.value}),className:"field"});
  const pick=async ev=>{const file=ev.target.files[0];if(!file)return;try{const image=await shrink(file);const color=await detectColor(image);set(p=>({...p,image,color}));}catch{alert("That photo format isn't supported. Use JPG or PNG.");}};
  return(<div className="fixed inset-0 z-20 flex items-end justify-center bg-ink/50 sm:items-center" onClick={onClose}>
    <form className="max-h-[92dvh] w-full max-w-md space-y-3 overflow-y-auto rounded-t-3xl bg-blush p-5 sm:rounded-3xl" onClick={ev=>ev.stopPropagation()}
      onSubmit={ev=>{ev.preventDefault();onSave({...f,image:f.image||art(f.category,"#f472a8")});onClose();}}>
      <h2 className="font-display text-2xl italic">{item.id?"Edit item":"Add clothes"}</h2>
      {f.image&&<img src={f.image} alt="" className="mx-auto h-40 object-contain"/>}
      <label className="block text-sm font-semibold">Photo<input type="file" accept="image/*" onChange={pick} className="field"/></label>
      <input required placeholder="Name, e.g. pink satin top" aria-label="Name" {...bind("name")}/>
      <select aria-label="Category" {...bind("category")}>{CATEGORIES.map(x=><option key={x}>{x}</option>)}</select>
      <select aria-label="Colour" {...bind("color")}>{Object.keys(COLORS).map(x=><option key={x}>{x}</option>)}</select>
      <div className="grid grid-cols-2 gap-2">
        <select aria-label="Occasion" {...bind("occasion")}>{OCCASIONS.map(x=><option key={x}>{x}</option>)}</select>
        <select aria-label="Season" {...bind("season")}>{SEASONS.map(x=><option key={x}>{x}</option>)}</select>
      </div>
      <div className="flex gap-2"><button className="btn flex-1">Save item</button>
        <button type="button" className="chip" onClick={onClose}>Cancel</button>
        {item.id&&<button type="button" className="chip text-rose" onClick={()=>{if(confirm("Delete this item?")){onDelete(item.id);onClose();}}}>Delete</button>}
      </div>
    </form></div>);
}
