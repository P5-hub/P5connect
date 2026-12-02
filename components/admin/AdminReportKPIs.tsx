"use client";
import { memo, useEffect, useMemo, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabaseClient";
import { loadSofortrabattReport } from "@/lib/sofortrabatt-report";

function buildSubmissionSearchFilter(searchKey: string) {
  const value = searchKey.trim();
  if (!value) return "";
  const filters = [`display_id.ilike.%${value}%`, `dealer_name.ilike.%${value}%`, `product_names.ilike.%${value}%`];
  if (/^\d+$/.test(value)) filters.push(`submission_id.eq.${Number(value)}`);
  return filters.join(",");
}
function buildSalesSearchFilter(searchKey: string) {
  const value = searchKey.trim();
  if (!value) return "";
  return [`display_id.ilike.%${value}%`, `product_name.ilike.%${value}%`, `dealer_name.ilike.%${value}%`].join(",");
}
function money(value: number | null) {
  return value == null ? "–" : value.toLocaleString("de-CH", {style:"currency", currency:"CHF"});
}
type KPI = {count: number; amount: number; invest: number | null; quantity: number | null};
function AdminReportKPIs({ typ, fromDate, toDate, search, client }: {
  client?: ReturnType<typeof getSupabaseBrowser>;
  typ?: string; fromDate?: string; toDate?: string; search?: string;
}) {
  const supabase = useMemo(() => client ?? getSupabaseBrowser(), [client]);
  const [kpi, setKpi] = useState<KPI>({count:0, amount:0, invest:null, quantity:null});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [investError, setInvestError] = useState(false);
  const searchKey = useMemo(() => (search ?? "").trim(), [search]);
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true); setError(null); setInvestError(false);
      try {
        if (typ === "sofortrabatt") {
          const claims = await loadSofortrabattReport(supabase, {from:fromDate,to:toDate,search:searchKey});
          if (!cancelled) setKpi({count:claims.length,amount:claims.reduce((sum,c)=>sum+Number(c.rabatt_betrag??0),0),invest:null,quantity:null});
          return;
        }
        const sales = typ === "verkauf";
        let query = sales
          ? supabase.from("v_sales_unified").select("revenue", {count:"exact"})
          : supabase.from("v_submission_history_header").select("total_amount", {count:"exact"});
        if (!sales && typ) query = query.eq("typ",typ);
        if (typ === "bestellung") query = query.eq("status","approved");
        if (fromDate) query = query.gte("created_at",`${fromDate}T00:00:00`);
        if (toDate) query = query.lte("created_at",`${toDate}T23:59:59`);
        if (searchKey) query = query.or(sales ? buildSalesSearchFilter(searchKey):buildSubmissionSearchFilter(searchKey));
        const {data,count,error:queryError} = await query;
        if (queryError) throw queryError;
        let invest: number | null = null, quantity: number | null = null;
        if (typ === "bestellung") {
          const {data: investments,error: rpcError} = await supabase.rpc("get_standard_order_invest_kpi", {
  p_from: fromDate || undefined,
  p_to: toDate || undefined,
  p_search: searchKey || undefined,
});
          if (rpcError) { console.error("Invest-KPI:",rpcError); if (!cancelled) setInvestError(true); }
          else { const row = investments?.[0]; invest = row?.total_invest == null ? null : Number(row.total_invest); quantity = row?.total_quantity == null ? null : Number(row.total_quantity); }
        }
        if (!cancelled) setKpi({count:count??0,amount:(data??[]).reduce((sum,r:any)=>sum+Number(sales?r.revenue??0:r.total_amount??0),0),invest,quantity});
      } catch (err) {
        if (!cancelled) {console.error("AdminReportKPIs:",err);setError("Kennzahlen konnten nicht geladen werden.");}
      } finally {if (!cancelled) setLoading(false);}
    }
    void load(); return ()=>{cancelled=true;};
  },[typ,fromDate,toDate,searchKey,supabase]);
  if (error) return <div role="alert" className="rounded-lg border p-4 text-sm text-red-700">{error}</div>;
  const cards = [
    {label:typ === "sofortrabatt" ? "Anträge":"Vorgänge",value:String(kpi.count)},
    {label:typ === "sofortrabatt" ? "Rabattbetrag (alle Status)":"Gesamtbetrag",value:money(kpi.amount)},
    ...(typ === "bestellung" ? [
      {label:"Invest Total",value:money(kpi.invest)},
      {label:"Ø Invest / Stück",value:money(kpi.invest != null && kpi.quantity != null && kpi.quantity > 0 ? kpi.invest/kpi.quantity:null)}
    ]:[])
  ];
  return <div className="space-y-2">
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${typ === "bestellung" ? "xl:grid-cols-4":""}`}>
      {cards.map(card=><div key={card.label} className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="text-xs text-gray-500">{card.label}</div>
        <div className="text-xl font-semibold">{loading ? "…":card.value}</div>
      </div>)}
    </div>
    {investError && <div role="alert" className="text-xs text-red-700">Invest-Kennzahlen konnten nicht geladen werden.</div>}
  </div>;
}
export default memo(AdminReportKPIs);
