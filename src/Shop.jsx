import { useState } from "react";
import Thumbs from "./Thumbs";
import { CATEGORIES, UPPER, LOWER, art } from "./data";
import { COLORS, DRESS, match, build } from "./style";
import { shrink, detectColor } from "./image";

export default function Shop({items,save}){
  const[p,setP]=useState(null),[looks,setLooks]=useState([]);
  const check=next=>{setP(next);setLooks([0,1,2].reduce((all)=>[...all,build(items,{occ:"Casual",anchor:next,avoid:all.flat().map(i=>i.id)})],[]));};
  const base={id:"candidate",name:"New find",category:"Shirts",color:"Pink",occasion:"Casual",season:"All season",wears:0,fav:false,laundry:false};
  const upload=async ev=>{const file=ev.target.files[0];if(!file)return;try{const image=await shrink(file);check({...base,image,color:await detectColor(image)});}catch{alert("Use a JPG or PNG photo.");}};
  const partners=p?items.filter(i=>(UPPER.includes(p.category)?LOWER:LOWER.includes(p.category)?UPPER:[...UPPER,...LOWER,"Footwear"]).includes(i.category)&&match(p.color,i.color)===2):[];
  const twins=p?items.filter(i=>i.category===p.category&&i.color===p.color):[];
  return<section className="space-y-4 py-4">
    <h2 className="font-display text-3xl italic">Will it go with what I own?</h2>
    <p>Check a possible purchase without adding it to your closet.</p>
    <div className="flex flex-wrap gap-2"><label className="btn cursor-pointer">+ Add product photo<input type="file" accept="image/*" className="sr-only" onChange={upload}/></label>
      <button className="chip" onClick={()=>check({...base,name:"Pink shirt",image:art("Shirts",COLORS.Pink)})}>Try a sample pink shirt</button></div>
    {p&&<>
      <img src={p.image} alt={p.name} className="h-48 rounded-2xl bg-white object-contain p-2"/>
      <div className="grid grid-cols-2 gap-2">
        <select className="field" aria-label="Category" value={p.category} onChange={ev=>check({...p,category:ev.target.value})}>{CATEGORIES.map(c=><option key={c}>{c}</option>)}</select>
        <select className="field" aria-label="Colour" value={p.color} onChange={ev=>check({...p,color:ev.target.value})}>{Object.keys(COLORS).map(c=><option key={c}>{c}</option>)}</select></div>
      <div className="rounded-2xl bg-white p-4"><b className="text-berry">{twins.length>1?"Think twice":partners.length>=4?"Goes with a lot":"Limited matches"}</b>
        <p>{partners.length} pieces match its colour. You own {twins.length} in the same category and colour.</p></div>
      {twins.length>0&&<><h3 className="font-semibold">Similar things you own</h3><Thumbs list={twins}/></>}
      <h3 className="font-semibold">Outfits with it</h3>{looks.map((l,n)=><Thumbs key={n} list={l}/>)}
      <button className="btn" onClick={()=>{const{id,...item}=p;save(item);setP(null);}}>I bought it, add to closet</button>
    </>}
  </section>;
}
