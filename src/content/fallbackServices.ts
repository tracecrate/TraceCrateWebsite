import designs from "./design-services.json";
import {defaultServices} from "./services";
import type {Service} from "@/lib/contentTypes";
const slugs=["seo","content-marketing","social-media-marketing","web-development","listing-optimisation","logo-print-design"];
const raw:Service[]=defaultServices.map(([title,summary,...points],i)=>({uuid:"preview-"+slugs[i],slug:slugs[i],title,summary,description:summary,sort_order:i+1,is_featured:i<2,sub_services:points.map((title,n)=>({title,description:"",sort_order:n+1,image_url:"",checklist:[]}))}));

export const fallbackServices=raw.map(item=>{const d=designs[item.slug as keyof typeof designs];return d ? {...item,sub_services:d.sub_services,detail:d.detail} : item});
