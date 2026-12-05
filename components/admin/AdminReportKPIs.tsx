"use client";
import { memo, useEffect, useMemo, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabaseClient";
import { orderReportArgs, EMPTY_PRODUCT_FILTERS, type ProductFilters } from "@/lib/report-filters";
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
function AdminReportKPIs({ typ, fromDate, toDate, search, client, productFilters = EMPTY_PRODUCT_FILTERS }: {
  client?: ReturnType<typeof getSupabaseBrowser>;
  typ?: string; fromDate?: string; toDate?: string; search?: string; productFilters?: ProductFilters;
}) {
  const supabase = useMemo(() => client ?? getSupabaseBrowser(), [client]);
  const [kpi, setKpi] = useState<KPI>({count:0, amount:0, invest:null, quantity:null});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchKey = useMemo(() => (search ?? "").trim(), [search]);
  const {ph2,ph3,category,gruppe} = productFilters;
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true); setError(null);
      try {
        if (typ === "sofortrabatt") {
          const claims = await loadSofortrabattReport(supabase, {from:fromDate,to:toDate,search:searchKey});
          if (!cancelled) setKpi({count:claims.length,amount:claims.reduce((sum,c)=>sum+Number(c.rabatt_betrag??0),0),invest:null,quantity:null});
          return;
        }
        if (typ === "bestellung") {
          const dates = { from: fromDate || "1900-01-01", to: toDate || "9999-12-31" };
          const {data,error} = await supabase.rpc("report_dashboard_v2", orderReportArgs(dates.from,dates.to,searchKey,{ph2,ph3,category,gruppe}));
          if (error) throw error;
          const row = data?.[0];
          if (!cancelled) setKpi({count:Number(row?.order_count??0),amount:Number(row?.total_revenue??0),invest:Number(row?.total_invest??0),quantity:Number(row?.total_quantity??0)});
          return;
        }
        const sales = typ === "verkauf";
        let query = sales
          ? supabase.from("v_sales_unified").select("revenue", {count:"exact"})
          : supabase.from("v_submission_history_header").select("total_amount", {count:"exact"});
        if (!sales && typ) query = query.eq("typ",typ);
        if (fromDate) query = query.gte("created_at",`${fromDate}T00:00:00`);
        if (toDate) query = query.lte("created_at",`${toDate}T23:59:59`);
        if (searchKey) query = query.or(sales ? buildSalesSearchFilter(searchKey):buildSubmissionSearchFilter(searchKey));
        const {data,count,error:queryError} = await query;
        if (queryError) throw queryError;
        if (!cancelled) setKpi({count:count??0,amount:(data??[]).reduce((sum,r:any)=>sum+Number(sales?r.revenue??0:r.total_amount??0),0),invest:null,quantity:null});
      } catch (err) {
        if (!cancelled) {console.error("AdminReportKPIs:",err);setError("Kennzahlen konnten nicht geladen werden.");}
      } finally {if (!cancelled) setLoading(false);}
    }
    void load(); return ()=>{cancelled=true;};
  },[typ,fromDate,toDate,searchKey,supabase,ph2,ph3,category,gruppe]);
  if (error) return <div role="alert" className="rounded-lg border p-4 text-sm text-red-700">{error}</div>;
  const cards = [
    {label:typ === "sofortrabatt" ? "Anträge":"Vorgänge",value:String(kpi.count)},
    {label:typ === "sofortrabatt" ? "Rabattbetrag (alle Status)":"Gesamtbetrag",value:money(kpi.amount)},
    ...(typ === "bestellung" ? [
      {label:"Menge Total",value:kpi.quantity == null ? "–" : String(kpi.quantity)},
      {label:"Invest Total",value:money(kpi.invest)},
      {label:"Ø Invest / Stück",value:money(kpi.invest != null && kpi.quantity != null && kpi.quantity > 0 ? kpi.invest/kpi.quantity:null)}
    ]:[])
  ];
  return <div className="space-y-2">
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${typ === "bestellung" ? "xl:grid-cols-5":""}`}>
      {cards.map(card=><div key={card.label} className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="text-xs text-gray-500">{card.label}</div>
        <div className={`text-xl font-semibold ${card.label.includes("Invest") && (kpi.invest ?? 0) < 0 ? "text-red-600" : ""}`}>{loading ? "…":card.value}</div>
      </div>)}
    </div>
  </div>;
}
export default memo(AdminReportKPIs);
