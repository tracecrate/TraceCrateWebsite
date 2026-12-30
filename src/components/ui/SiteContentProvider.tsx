"use client";
import {createContext, useContext} from "react";
import type {SiteContent} from "@/lib/siteContent";
import defaults from "@/content/site-content.json";
const Context = createContext<SiteContent>(defaults as SiteContent);
export const useSiteContent = () => useContext(Context);
export default function SiteContentProvider({content,children}:{content:SiteContent;children:React.ReactNode}) {
  return <Context.Provider value={content}>{children}</Context.Provider>;
}
