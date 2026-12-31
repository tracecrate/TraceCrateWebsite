"use client";
import Link from "next/link";
import {useEffect,useRef,useState,type ReactNode} from "react";
export default function DetailLink({available,title,href,children,className,"aria-label":label}:{available:boolean;title:string;href:string;children:ReactNode;className:string;"aria-label"?:string}){
 const [busy,setBusy]=useState(false);
 const [failed,setFailed]=useState(false);
 async function check(){
   if(busy)return;
   setBusy(true);
   try {
     const slug=href.split("/").pop()!;
     const res=await fetch("/service-availability?slug="+encodeURIComponent(slug),{cache:"no-store",signal:AbortSignal.timeout(12000)});
     if(!res.ok)throw Error();
     const result=await res.json();
     if(result.available===true){window.location.assign(href);return;}
     if(result.available!==false)throw Error();
     setFailed(false);
   }catch{setFailed(true)}
   finally{setBusy(false)}
   ref.current?.showModal();
 }
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   const url=new URL(window.location.href);
   if(!available && url.searchParams.get("missing")===href.split("/").pop()){
     ref.current?.showModal();
     url.searchParams.delete("missing");
     window.history.replaceState(window.history.state,"",url);
   }
 },[available,href]);

 return <>
 {available ? <Link prefetch={false} href={href} className={className} aria-label={label} aria-busy={busy} onClick={e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();void check();
 }}>{children}</Link> : <button type="button" disabled={busy} aria-busy={busy} className={className+" cursor-pointer"} aria-label={label||"View details for "+title} aria-haspopup="dialog" onClick={check}>{children}</button>}
 <dialog ref={ref} aria-label={title} className="m-auto w-[min(90vw,26rem)] rounded-3xl bg-white p-8 text-center text-black shadow-xl backdrop:bg-black/45" onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}>
 <h2 className="text-xl font-semibold">{title}</h2><p className="my-5 text-neutral-600">{failed?"Unable to check this service. Please try again.":"No details yet"}</p>
 <button type="button" className="cursor-pointer rounded-full bg-black px-6 py-3 text-sm text-white" onClick={()=>ref.current?.close()}>Close</button>
 </dialog></>
}
