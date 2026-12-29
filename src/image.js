import { COLORS } from "./style";
// Shrinks the photo so it fits inside a free Firestore document
export async function shrink(file){
  const img=await createImageBitmap(file),k=Math.min(1,700/Math.max(img.width,img.height));
  const c=document.createElement("canvas");c.width=img.width*k;c.height=img.height*k;
  const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
  return c.toDataURL("image/jpeg",0.75);
}
// Guesses the colour from the middle of the photo; you can correct it in the form
export async function detectColor(src){
  const img=new Image();img.src=src;await img.decode();
  const c=document.createElement("canvas");c.width=c.height=20;const g=c.getContext("2d");
  g.drawImage(img,img.width*.35,img.height*.35,img.width*.3,img.height*.3,0,0,20,20);
  const d=g.getImageData(0,0,20,20).data,avg=[0,1,2].map(k=>d.reduce((s,v,i)=>i%4===k?s+v:s,0)/400);
  const dist=hex=>avg.reduce((s,v,k)=>s+(v-parseInt(hex.slice(1+k*2,3+k*2),16))**2,0);
  return Object.entries(COLORS).sort((a,b)=>dist(a[1])-dist(b[1]))[0][0];
}
