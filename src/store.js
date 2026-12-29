import { useEffect, useState } from "react";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore, collection, doc, setDoc, deleteDoc, onSnapshot } from "firebase/firestore";
import { DEMO } from "./data";

const e=import.meta.env;
export const cloud=Boolean(e.VITE_FIREBASE_API_KEY);
let auth,db;
if(cloud){const app=initializeApp({apiKey:e.VITE_FIREBASE_API_KEY,authDomain:e.VITE_FIREBASE_AUTH_DOMAIN,projectId:e.VITE_FIREBASE_PROJECT_ID,appId:e.VITE_FIREBASE_APP_ID});auth=getAuth(app);db=getFirestore(app);}
export const login=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(x=>alert("Sign-in failed: "+x.message));
export const logout=()=>signOut(auth);
export function useUser(){const[u,set]=useState(cloud?undefined:null);useEffect(()=>cloud?onAuthStateChanged(auth,set):undefined,[]);return u;}

// Signed in: private Firestore data. Otherwise: demo data kept in this browser only.
export function useCollection(name,uid){
  const key="mahi-demo2-"+name;
  const[list,setList]=useState(()=>{if(uid)return[];try{const s=localStorage.getItem(key);if(s)return JSON.parse(s);}catch{}return name==="items"?DEMO:[];});
  useEffect(()=>{if(uid)return onSnapshot(collection(db,"users",uid,name),s=>setList(s.docs.map(d=>({...d.data(),id:d.id}))),x=>alert(x.message));},[uid,name]);
  useEffect(()=>{if(!uid)try{localStorage.setItem(key,JSON.stringify(list));}catch{alert("Browser storage is full.");}},[list,uid]);
  const fail=x=>alert("Could not save: "+x.message);
  const save=item=>{const id=item.id||crypto.randomUUID(),next={...item,id};
    if(uid)setDoc(doc(db,"users",uid,name,id),next).catch(fail);
    else setList(l=>l.some(i=>i.id===id)?l.map(i=>i.id===id?next:i):[next,...l]);};
  const remove=id=>uid?deleteDoc(doc(db,"users",uid,name,id)).catch(fail):setList(l=>l.filter(i=>i.id!==id));
  return[list,save,remove];
}
