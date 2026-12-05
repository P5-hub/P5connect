"use client";

import { useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { AREA_LABELS, productTypeLabel, selectedProductTypes, encodeProductTypes, matchesProductFilter, type ProductFilters } from "@/lib/report-filters";

type FilterOption = { [K in keyof ProductFilters]: string | null };
type Props = { value: ProductFilters; options: FilterOption[]; onChange: (value: ProductFilters) => void; error?: boolean };
const TV = ["type:LCD TV", "type:OLED TV"];
const QUICK = [
  { label: "Alle", types: [] },
  { label: "TV", types: TV },
  { label: "TV-Zubehör", types: ["type:TV-Zubehör"] },
  { label: "Soundbars", types: ["type:Soundbars"] },
  { label: "Kopfhörer", types: ["type:Kopfhörer"] },
  { label: "Tragbare Lautsprecher", types: ["type:Tragbare Lautsprecher"] },
];
const PRIORITY = [...TV, "type:TV-Zubehör", "type:Soundbars", "type:Kopfhörer", "type:Tragbare Lautsprecher", "type:Gaming", "type:Blu-ray & DVD", "type:Garantieverlängerung"];
const AREA_ORDER = ["TME", "HAV", "PEN", "DIM", "MOB", "MSO", "NPP"];
const sorted = (items: string[], order: string[]) => [...items].sort((a,b) => (order.indexOf(a) < 0 ? 999 : order.indexOf(a)) - (order.indexOf(b) < 0 ? 999 : order.indexOf(b)) || a.localeCompare(b,"de-CH"));
const selectClass = "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm";
const buttonClass = (active: boolean) => `rounded-md border px-3 py-2 text-sm font-medium transition-colors ${active ? "border-blue-700 bg-blue-700 text-white" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"}`;
const same = (a: string[],b: string[]) => a.length === b.length && a.every(t => b.includes(t));
export default function ReportProductFilters({ value, options, onChange, error }: Props) {
  const [advanced, setAdvanced] = useState(false);
  const selected = selectedProductTypes(value.ph3);
  const tv = !value.ph2 && selected.length > 0 && selected.every(t => TV.includes(t));
  const headphones = !value.ph2 && same(selected,["type:Kopfhörer"]);
  const unique = (field: keyof ProductFilters, rows: FilterOption[]) => [...new Set(rows.map(r=>r[field]).filter((v): v is string=>Boolean(v)))];
  const areaRows = options.filter(r=>matchesProductFilter(r.ph2,value.ph2,"ph2"));
  const typeRows = areaRows.filter(r=>matchesProductFilter(r.ph3,value.ph3,"ph3"));
  const categoryRows = typeRows.filter(r=>matchesProductFilter(r.category,value.category,"category"));
  const types = sorted(unique("ph3",areaRows),PRIORITY);
  const categories = unique("category",typeRows).sort((a,b)=>a.localeCompare(b,"de-CH"));
  const series = unique("gruppe",categoryRows).sort((a,b)=>a.localeCompare(b,"de-CH"));
  const extra = !value.ph2 && selected.length === 1 && !QUICK.some(q=>q.types.includes(selected[0]));
  const otherTypes = sorted(unique("ph3",options).filter(t=>!QUICK.some(q=>q.types.includes(t))),PRIORITY);
  const quick = (types: string[]) => onChange({ph2:"",ph3:encodeProductTypes(types),category:"",gruppe:""});
  const updateTypes = (next: string[]) => onChange({...value,ph3:encodeProductTypes(next),category:"",gruppe:""});
  const select = (label: string, field: "ph2"|"category"|"gruppe", list: string[]) => <label className="block min-w-0"><span className="mb-1 block text-xs font-medium text-gray-500">{label}</span><select className={selectClass} value={value[field]} onChange={e=>onChange({...value,[field]:e.target.value,...(field==="ph2"?{ph3:"",category:"",gruppe:""}:field==="category"?{gruppe:""}:{})})}><option value="">Alle</option>{list.map(v=><option key={v} value={v}>{field==="ph2"?AREA_LABELS[v]??v:v}</option>)}</select></label>;
  const summary = [value.ph2 ? AREA_LABELS[value.ph2] ?? value.ph2 : "", value.category, value.gruppe, selected.length && !tv && !QUICK.some(q=>same(q.types,selected)) && !extra ? selected.map(productTypeLabel).join(", ") : ""].filter(Boolean).join(" · ");
  return <div className="mt-3 space-y-2 border-t border-gray-200 pt-3">
    <div className="text-xs font-medium text-gray-500">Produktgruppe</div>
    <div className="flex flex-wrap items-center gap-2">
      {QUICK.map(q=>{const active=!value.ph2 && (q.label==="TV"?tv:same(selected,q.types)); return <button key={q.label} type="button" aria-pressed={active} className={buttonClass(active)} onClick={()=>quick(q.types)}>{q.label}</button>;})}
      <select aria-label="Weitere Produktgruppen" className={`max-w-full rounded-md border px-3 py-2 text-sm ${extra?"border-blue-700 bg-blue-50 text-blue-800":"border-gray-300 bg-white text-gray-700"}`} value={extra?selected[0]:""} onChange={e=>{if(e.target.value)quick([e.target.value]);}}><option value="">Weitere …</option>{otherTypes.map(t=><option key={t} value={t}>{productTypeLabel(t)}</option>)}</select>
    </div>
    {tv && <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-xs text-gray-500">TV (ohne Zubehör)</span>{[{label:"Alle TV",types:TV},{label:"LCD",types:[TV[0]]},{label:"OLED",types:[TV[1]]}].map(q=><button key={q.label} type="button" aria-pressed={same(selected,q.types)} className={buttonClass(same(selected,q.types))} onClick={()=>quick(q.types)}>{q.label}</button>)}</div>}
    {headphones && <div className="flex flex-wrap items-center gap-2"><span className="mr-1 text-xs text-gray-500">Kopfhörer</span>{[{label:"Alle",value:""},...categories.map(c=>({label:c.replace(/^Kopfhörer,\s*/,""),value:c}))].map(q=><button key={q.value} type="button" aria-pressed={value.category===q.value} className={buttonClass(value.category===q.value)} onClick={()=>onChange({...value,category:q.value,gruppe:""})}>{q.label}</button>)}</div>}
    <button type="button" aria-expanded={advanced} onClick={()=>setAdvanced(v=>!v)} className="flex items-center gap-2 py-1 text-sm text-gray-600 hover:text-gray-900"><SlidersHorizontal className="h-4 w-4"/>Erweiterte Filter / Mehrfachauswahl<ChevronDown className={`h-4 w-4 ${advanced?"rotate-180":""}`}/></button>
    {summary && <p className="text-xs text-gray-600">Zusatzfilter: {summary}</p>}
    {advanced && <div className="space-y-3 rounded-md border border-gray-200 bg-gray-50 p-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">{select("Produktbereich","ph2",sorted(unique("ph2",options),AREA_ORDER))}{select("Kategorie","category",categories)}{select("Produktserie","gruppe",series)}</div>
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-medium text-gray-500">Produkttypen kombinieren</span><button type="button" className="text-xs text-blue-700 hover:underline" onClick={()=>updateTypes([])}>Alle Produkttypen</button></div>
      <div className="grid max-h-48 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3">{types.map(t=><label key={t} className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"><input type="checkbox" checked={selected.includes(t)} className="h-4 w-4 accent-blue-700" onChange={e=>updateTypes(e.target.checked?[...selected,t]:selected.filter(x=>x!==t))}/>{productTypeLabel(t)}</label>)}</div>
      <p className="text-xs text-gray-500">Änderungen werden automatisch übernommen. Eine neue Schnellauswahl ersetzt nur die Produktfilter.</p>
    </div>}
    {error && <p role="alert" className="text-xs text-red-700">Produktfilter konnten nicht geladen werden.</p>}
  </div>;
}
