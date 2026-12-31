import {createElement,type ReactNode} from "react"
import MediaImage from "./MediaImage"
import "./formatted.css"
type Node={type:string;text?:string;attrs?:{src?:string;href?:string;title?:string;alt?:string;level?:number};marks?:Node[];content?:Node[]}
const tags=new Map(Object.entries({doc:"div",paragraph:"p",bulletList:"ul",orderedList:"ol",listItem:"li",blockquote:"blockquote"}))
const marks=new Map(Object.entries({bold:"strong",italic:"em",underline:"u",highlight:"mark",strike:"s"}))
function render(n:Node,i:number,depth=0):ReactNode {
 if(depth>30)return null
 const tag=n.type==="heading"?(n.attrs?.level===3?"h3":"h2"):tags.get(n.type)
 if(tag)return createElement(tag,{key:i},n.content?.map((v,j)=>render(v,j,depth+1)))
 if(n.type==="hardBreak")return <br key={i}/>
 if(n.type==="image"&&n.attrs?.src&&/^(https?:\/\/|\/(?!\/))/i.test(n.attrs.src))return <MediaImage key={i} src={n.attrs.src} alt={n.attrs.alt||""} title={n.attrs.title}/>
 if(n.type!=="text")return null
 let value:ReactNode=n.text
 for(const m of n.marks||[]){
 const mark=marks.get(m.type)
 if(mark)value=createElement(mark,null,value)
 if(m.type==="link"&&m.attrs?.href&&/^https?:\/\//i.test(m.attrs.href))value=<a href={m.attrs.href}>{value}</a>
 }
 return <span key={i}>{value}</span>
}
export default function Formatted({value}:{value:string}){
 try{return <div className="formatted">{value.startsWith("TC1:")?render(JSON.parse(value.slice(4)),0):value}</div>}catch{return null}
}
