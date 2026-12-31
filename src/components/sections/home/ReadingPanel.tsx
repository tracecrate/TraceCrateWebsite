"use client";
import styles from "./ReadingPanel.module.css";
import {useEffect,useRef,type ReactNode} from "react";

export default function ReadingPanel({title,children}:{title:string;children:ReactNode}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const panel=ref.current!;
  const lines=Array.from(panel.querySelectorAll<HTMLElement>("p,li"));
  let frame=0;
  function paint(){
   frame=0;
   const box=panel.getBoundingClientRect();
   if(box.bottom<0||box.top>innerHeight)return;
   const nested=panel.scrollHeight>panel.clientHeight+1;
   const focus=nested?box.top+box.height*.34:innerHeight*.48;
   const range=nested?box.height*.68:innerHeight*.47;
   const tones=lines.map(line=>{
    const r=line.getBoundingClientRect();
    const distance=Math.max(0,r.top-focus,focus-r.bottom);
    return Math.round(175*Math.min(1,distance/range));
   });
   lines.forEach((line,i)=>{line.style.color='rgb('+tones[i]+','+tones[i]+','+tones[i]+')'});
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
  const observer=new ResizeObserver(schedule);
  observer.observe(panel);
  panel.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",schedule);
  panel.addEventListener("transitionend",schedule);
  schedule();
  return ()=>{
   observer.disconnect();cancelAnimationFrame(frame);
   panel.removeEventListener("scroll",schedule);
   window.removeEventListener("scroll",schedule);
   window.removeEventListener("resize",schedule);
   panel.removeEventListener("transitionend",schedule);
  };
 },[]);
 return <div ref={ref} role="region" aria-label={title} tabIndex={0}
 className={styles.panel+" space-y-5 text-lg font-bold  focus-visible:outline-2 focus-visible:outline-offset-4  md:text-[clamp(1.375rem,2.3vw,2rem)]   motion-safe:[&_p]:transition-colors motion-safe:[&_li]:transition-colors"}>
 {children}
 </div>
}
