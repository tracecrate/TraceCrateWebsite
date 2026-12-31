import {published} from "@/lib/sections";
import ServiceSections from "./ServiceSections";
import type {Service} from "@/lib/api";
import {ConsultCta} from "./ConsultCta";
export default function ServiceContent({service}:{service:Service}){
 const sections=published(service);
 if(!sections.length)return null;
 return <><ServiceSections service={service} sections={sections}/><ConsultCta showIntro={false}/></>;
}
