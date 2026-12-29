import { useState } from "react";
import { CATEGORIES } from "./data";
import { cloud, login, logout, useUser, useCollection } from "./store";
import ItemForm from "./ItemForm";
import Stylist from "./Stylist";
import Trip from "./Trip";
import Shop from "./Shop";
import Thumbs from "./Thumbs";

const blank={name:"",category:"Tops",occasion:"Casual",color:"White",season:"All season",image:"",wears:0,fav:false,laundry:false};
const DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const TABS=["Closet","Stylist","Trip","Shopping","Planner","Insights"];

export default function App(){
  const user=useUser(),[demo,setDemo]=useState(!cloud);
  if(user===undefined)return<p className="p-10 text-center">Opening your closet…</p>;
  if(!user&&!demo)return(<main className="grid min-h-dvh place-content-center gap-4 p-6 text-center">
    <h1 className="font-display text-6xl italic text-berry">Mahi’s Closet</h1>
    <button className="btn" onClick={login}>Sign in with Google</button>
    <button className="chip" onClick={()=>setDemo(true)}>See the demo with test clothes</button></main>);
  return<Closet key={user?.uid||"demo"} user={user} leaveDemo={()=>setDemo(false)}/>;
}

function Closet({user,leaveDemo}){
  const[items,save,remove]=useCollection("items",user?.uid);
  const[looks,saveLook,removeLook]=useCollection("looks",user?.uid);
  const[plan,savePlan]=useCollection("plan",user?.uid);
  const[trips,saveTrip]=useCollection("trips",user?.uid);
  const[tab,setTab]=useState("Closet"),[cat,setCat]=useState("All"),[q,setQ]=useState(""),[fav,setFav]=useState(false);
  const[editing,setEditing]=useState(null);

  const shown=items.filter(i=>(cat==="All"||i.category===cat)&&(!fav||i.fav)&&i.name.toLowerCase().includes(q.toLowerCase()));
  const byId=ids=>ids.map(id=>items.find(i=>i.id===id)).filter(Boolean);
  const wear=list=>list.forEach(i=>save({...i,wears:i.wears+1}));
  const backup=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify({items,looks,plan,trips})],{type:"application/json"}));a.download="mahi-closet-backup.json";a.click();};
  return(<div className="mx-auto max-w-6xl px-4 pb-28">
    <header className="flex items-center justify-between gap-2 py-5">
      <h1 className="font-display text-3xl italic text-berry sm:text-5xl">Mahi’s Closet</h1>
      {user?<button className="chip" onClick={logout}>Sign out</button>:cloud?<button className="chip" onClick={leaveDemo}>Leave demo</button>:<span className="chip">Demo</span>}
    </header>
    <nav className="fixed inset-x-0 bottom-0 z-10 flex gap-2 overflow-x-auto border-t border-petal bg-white p-3 sm:static sm:justify-start sm:border-0 sm:bg-transparent sm:px-0">
      {TABS.map(t=><button key={t} className={"chip "+(tab===t?"on":"")} onClick={()=>setTab(t)}>{t}</button>)}
    </nav>

    {tab==="Closet"&&<>
      <div className="my-3 flex gap-2">
        <input className="field" placeholder="Search your clothes" aria-label="Search" value={q} onChange={ev=>setQ(ev.target.value)}/>
        <button className={"chip "+(fav?"on":"")} onClick={()=>setFav(!fav)}>♥ Favourites</button>
        <button className="btn shrink-0" onClick={()=>setEditing(blank)}>+ Add</button>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-3">{["All",...CATEGORIES].map(c=><button key={c} className={"chip "+(cat===c?"on":"")} onClick={()=>setCat(c)}>{c} {c==="All"?items.length:items.filter(i=>i.category===c).length}</button>)}</div>
      {!shown.length&&<p className="py-16 text-center">Nothing here yet. Add an item or change the filter.</p>}
      <ul className="grid grid-cols-2 gap-x-3 gap-y-6 border-t-4 border-berry pt-4 sm:grid-cols-3 lg:grid-cols-5">
        {shown.map(i=><li key={i.id} className="relative rounded-b-2xl rounded-t-[2.5rem] bg-white p-3">
          <span className="absolute -top-5 left-1/2 h-5 w-0.5 bg-berry"/>
          <button className="block w-full" onClick={()=>setEditing(i)} aria-label={"Edit "+i.name}><img src={i.image} alt="" className={"aspect-square w-full object-contain "+(i.laundry?"opacity-40":"")}/></button>
          <p className="truncate font-semibold">{i.name}</p><p className="text-xs">{i.category}, worn {i.wears}×</p>
          <div className="mt-2 flex flex-wrap gap-1 text-xs">
            <button className={"chip !px-2 "+(i.fav?"on":"")} aria-label="Favourite" onClick={()=>save({...i,fav:!i.fav})}>♥</button>
            <button className="chip !px-2" onClick={()=>wear([i])}>Wore it</button>
            <button className={"chip !px-2 "+(i.laundry?"on":"")} onClick={()=>save({...i,laundry:!i.laundry})}>Laundry</button>
          </div></li>)}
      </ul></>}

    {tab==="Stylist"&&<Stylist items={items} looks={looks} saveLook={saveLook} removeLook={removeLook} wear={wear}/>}
    {tab==="Trip"&&<Trip items={items} trip={trips.find(t=>t.id==="current")} saveTrip={saveTrip}/>}
    {tab==="Shopping"&&<Shop items={items} save={save}/>}

    {tab==="Planner"&&<section className="grid gap-3 py-4 md:grid-cols-2">{DAYS.map(d=>{const look=looks.find(l=>l.id===plan.find(p=>p.id===d)?.look);return(
      <div key={d} className="space-y-2 rounded-2xl bg-white p-3"><label className="font-semibold">{d}
        <select className="field" value={look?.id||""} onChange={ev=>savePlan({id:d,look:ev.target.value})}><option value="">{looks.length?"No look planned":"Save a look in the Stylist first"}</option>{looks.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
        {look&&<Thumbs list={byId(look.ids)}/>}</div>);})}</section>}

    {tab==="Insights"&&<section className="space-y-4 py-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{[["Items",items.length],["Never worn",items.filter(i=>!i.wears).length],["In laundry",items.filter(i=>i.laundry).length],["Saved looks",looks.length]].map(([k,v])=><div key={k} className="rounded-2xl bg-white p-4"><b className="text-3xl text-berry">{v}</b><p>{k}</p></div>)}</div>
      <h2 className="font-display text-2xl italic">Most worn</h2>
      <Thumbs list={[...items].sort((a,b)=>b.wears-a.wears).slice(0,5)}/>
      <h2 className="font-display text-2xl italic">Waiting to be worn</h2>
      <Thumbs list={items.filter(i=>!i.wears)}/>
      <button className="btn" onClick={backup}>Download backup</button>
    </section>}

    <details className="mt-8 text-sm"><summary className="cursor-pointer">How styling works</summary><p>Outfits are picked by rules on your device: occasion and season, colour matching, how often you wore a piece, and whether it is in the laundry. No photos are sent to an AI service.</p></details>

    {editing&&<ItemForm item={editing} onSave={save} onDelete={remove} onClose={()=>setEditing(null)}/>}
  </div>);
}
