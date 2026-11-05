"use client";
import { memo, useEffect, useMemo, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabaseClient";
import { loadSofortrabattReport } from "@/lib/sofortrabatt-report";

function buildSubmissionSearchFilter(searchKey: string) {
  const value = searchKey.trim();

  if (!value) return "";

  const filters = [
    `display_id.ilike.%${value}%`,
    `dealer_name.ilike.%${value}%`,
    `product_names.ilike.%${value}%`,
  ];

  if (/^\d+$/.test(value)) {
    filters.push(`submission_id.eq.${Number(value)}`);
  }

  return filters.join(",");
}

function buildSalesSearchFilter(searchKey: string) {
  const value = searchKey.trim();

  if (!value) return "";

  return [
    `display_id.ilike.%${value}%`,
    `product_name.ilike.%${value}%`,
    `dealer_name.ilike.%${value}%`,
  ].join(",");
}

function AdminReportKPIs({ typ, fromDate, toDate, search, client }: {
  client?: ReturnType<typeof getSupabaseBrowser>;
  typ?: string; fromDate?: string; toDate?: string; search?: string;
}) {
  const supabase = useMemo(() => client ?? getSupabaseBrowser(), [client]);
  const [kpi, setKpi] = useState({ count: 0, amount: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchKey = useMemo(() => (search ?? "").trim(), [search]);
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        if (typ === "sofortrabatt") {
          const claims = await loadSofortrabattReport(supabase, {
            from: fromDate, to: toDate, search: searchKey,
          });
          if (!cancelled) setKpi({ count: claims.length, amount: claims.reduce(
            (sum, c) => sum + Number(c.rabatt_betrag ?? 0), 0
          ) });
          return;
        }
        const sales = typ === "verkauf";
        let query = sales
          ? supabase.from("v_sales_unified").select("revenue", { count: "exact" })
          : supabase.from("v_submission_history_header").select("total_amount", { count: "exact" });
        if (!sales && typ) query = query.eq("typ", typ);
        if (typ === "bestellung") query = query.eq("status", "approved");
        if (fromDate) query = query.gte("created_at", `${fromDate}T00:00:00`);
        if (toDate) query = query.lte("created_at", `${toDate}T23:59:59`);
        if (searchKey) query = query.or(sales
          ? buildSalesSearchFilter(searchKey) : buildSubmissionSearchFilter(searchKey));
        const { data, count, error: queryError } = await query;
        if (queryError) throw queryError;
        if (!cancelled) setKpi({ count: count ?? 0, amount: (data ?? []).reduce(
          (sum, r: any) => sum + Number(sales ? r.revenue ?? 0 : r.total_amount ?? 0), 0
        ) });
      } catch (error) {
        if (!cancelled) {
          console.error("AdminReportKPIs:", error);
          setError("Kennzahlen konnten nicht geladen werden.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [typ, fromDate, toDate, searchKey, supabase]);
  if (error) return <div role="alert" className="rounded-lg border p-4 text-sm text-red-700">{error}</div>;
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="text-xs text-gray-500">{typ === "sofortrabatt" ? "Anträge" : "Vorgänge"}</div>
      <div className="text-xl font-semibold">{loading ? "…" : kpi.count}</div>
    </div>
    <div className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="text-xs text-gray-500">{typ === "sofortrabatt" ? "Rabattbetrag (alle Status)" : "Gesamtbetrag"}</div>
      <div className="text-xl font-semibold">{loading ? "…" : kpi.amount.toLocaleString("de-CH", {
        style: "currency", currency: "CHF",
      })}</div>
    </div>
  </div>;
}

export default memo(AdminReportKPIs);
