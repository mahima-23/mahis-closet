export default function Thumbs({list,big}){
  return<div className={big?"grid grid-cols-2 gap-3 md:grid-cols-4":"flex gap-2 overflow-x-auto"}>{list.map(i=>
    <figure key={i.id} className={big?"rounded-2xl bg-white p-3":"w-24 shrink-0 rounded-xl bg-white p-1"}>
      <img src={i.image} alt={i.name} title={i.name} className="aspect-square w-full object-contain"/>
      {big&&<figcaption className="truncate text-sm font-semibold">{i.name}</figcaption>}
    </figure>)}</div>;
}
