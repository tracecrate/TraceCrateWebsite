import {getService} from "@/lib/api";
import {published} from "@/lib/sections";
export const dynamic="force-dynamic";
export async function GET(request:Request){
 const slug=new URL(request.url).searchParams.get("slug");
 if(!slug || !/^[a-z0-9_-]{1,180}$/i.test(slug))return new Response(null,{status:400});
 const service=await getService(slug);
 if(!service)return new Response(null,{status:503});
 return Response.json({available:published(service).length>0},{headers:{"Cache-Control":"no-store"}});
}
