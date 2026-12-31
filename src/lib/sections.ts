import type {Service} from './contentTypes';
import type {PageSection} from '@/components/sections/services/ServiceSections';
export function published(s:Service){
  const rows=(s.detail as {sections?:PageSection[]}|undefined)?.sections;
  return Array.isArray(rows)?rows.filter(r=>r && r.enabled!==false && ['hero','statistics','points','process','benefits','text','cta'].includes(r.type)
    && (r.title?.trim() || r.description?.trim() || r.highlight?.trim() || r.image_url || r.items?.length || r.source==='company' || (r.source==='sub_services' && s.sub_services?.length))):[];
}
