import { UPPER, LOWER } from "./data";
export { COLORS } from "./data";
const NEUTRAL=["White","Black","Grey","Beige","Brown","Denim"];
const PAIRS=["Pink-Red","Pink-Purple","Pink-Green","Orange-Green","Yellow-Purple","Yellow-Green","Red-Pink"];
export const match=(a,b)=>!a||!b||NEUTRAL.includes(a)||NEUTRAL.includes(b)?2:PAIRS.includes(a+"-"+b)||PAIRS.includes(b+"-"+a)?2:a===b?1:0;
export const DRESS=["Dresses","Ethnic wear"];
export const PRESETS=["Dinner with friends","Dinner date","Office meeting","Weekend brunch","Goa beach day","Winter getaway","Wedding function","Gym session"];
export function read(text){
  const t=text.toLowerCase(),find=list=>list.find(([re])=>re.test(t))?.[1];
  return{occ:find([[/gym|workout|yoga|\brun/,"Gym"],[/office|meeting|interview|work\b/,"Office"],[/wedding|puja|diwali|festiv|sangeet/,"Festive"],[/date|party|dinner|birthday|club/,"Party"],[/trip|travel|airport|getaway/,"Travel"]])||"Casual",
    season:find([[/beach|goa|summer/,"Summer"],[/rain|monsoon/,"Monsoon"],[/winter|snow|cold|manali/,"Winter"]])||""};
}
// Scores clean clothes by occasion, colour harmony, wear count and variety
export function build(items,{occ="Casual",season="",anchor,avoid=[]}={}){
  const chosen=anchor?[anchor]:[];
  const pick=cats=>{
    const best=items.filter(i=>cats.includes(i.category)&&!i.laundry&&!(season==="Winter"&&["Shorts","Skorts"].includes(i.category))&&(!season||i.season==="All season"||i.season===season)&&(occ==="Gym"?i.occasion==="Gym":i.occasion!=="Gym"))
      .map(i=>[i,(i.occasion===occ?6:0)+chosen.reduce((s,c)=>s+match(c.color,i.color),0)-i.wears*0.1-(avoid.includes(i.id)?4:0)+(season==="Summer"&&["Shorts","Skorts","Skirts"].includes(i.category)?3:0)+Math.random()*2]).sort((a,b)=>b[1]-a[1])[0]?.[0];
    if(best)chosen.push(best);
  };
  const has=cats=>chosen.some(i=>cats.includes(i.category));
  const dressy=!has(UPPER)&&!has(LOWER)&&["Party","Festive"].includes(occ)&&(occ==="Festive"||Math.random()<0.6);
  if(dressy)pick(DRESS);
  if(!has(DRESS)){if(!has(UPPER))pick(UPPER);if(!has(LOWER))pick(LOWER);}
  if(season==="Winter"&&!has(["Jackets"]))pick(["Jackets"]);
  for(const c of["Footwear","Bags","Accessories"])if(!has([c])&&!(occ==="Gym"&&c!=="Footwear"))pick([c]);
  return chosen;
}
export function note(list){
  const[a,b]=list;if(!b)return"Add more clothes for a fuller suggestion.";
  const colour=match(a.color,b.color)===2?`The ${(b.color||"").toLowerCase()} and ${(a.color||"").toLowerCase()} sit well together.`:"This is a bold colour mix, so keep accessories simple.";
  return colour.replace(/ {2,}/g," ")+" Finish with a neat tuck or one statement piece.";
}
