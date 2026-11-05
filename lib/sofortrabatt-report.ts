import type { SupabaseClient } from "@supabase/supabase-js";

export type SofortrabattReportRow = {
  claim_id: number | string;
  dealer_id: number | null;
  dealer_name: string | null;
  dealer_email: string | null;
  submission_date: string | null;
  created_at: string | null;
  status: string | null;
  rabatt_level: string | number | null;
  rabatt_betrag: number | string | null;
  product_list: string | null;
  invoice_file_url: string | null;
  comment: string | null;
};

// Shared by KPI, activity and export: one row per claim, all statuses.
// Fetch every page before searching so neither sums nor exports stop at 1,000.
async function fetchSofortrabattReport(
  supabase: SupabaseClient,
  filters: { from?: string; to?: string; search?: string }
): Promise<SofortrabattReportRow[]> {
  const rows: SofortrabattReportRow[] = [];
  const pageSize = 500;
  let endExclusive: string | undefined;
  for (const value of [filters.from, filters.to]) {
    if (value && (!/^\d{4}-\d{2}-\d{2}$/.test(value) ||
        !Number.isFinite(Date.parse(value)) ||
        new Date(value).toISOString().slice(0, 10) !== value)) {
      throw new Error("Ungültiges Datum.");
    }
  }
  if (filters.from && filters.to && filters.from > filters.to) {
    throw new Error("Das Von-Datum darf nicht nach dem Bis-Datum liegen.");
  }
  if (filters.to) {
    const next = new Date(`${filters.to}T00:00:00Z`);
    next.setUTCDate(next.getUTCDate() + 1);
    endExclusive = next.toISOString().slice(0, 10);
  }
  for (let offset = 0; ; offset += pageSize) {
    let query = supabase.from("sofortrabatt_dashboard").select(
      "claim_id, dealer_id, dealer_name, dealer_email, submission_date, created_at, status, rabatt_level, rabatt_betrag, product_list, invoice_file_url, comment"
    );
    if (filters.from) query = query.gte("submission_date", filters.from);
    if (endExclusive) query = query.lt("submission_date", endExclusive);
    const { data, error } = await query
      .order("submission_date", { ascending: false })
      .order("claim_id", { ascending: false })
      .range(offset, offset + pageSize - 1);
    if (error) throw error;
    const page = (data ?? []) as SofortrabattReportRow[];
    rows.push(...page);
    if (page.length < pageSize) break;
  }
  const key = (filters.search ?? "").trim().toLocaleLowerCase("de-CH");
  if (!key) return rows;
  // Literal matching avoids inserting user input into PostgREST filter syntax.
  return rows.filter((r) =>
    [String(r.claim_id), r.dealer_name, r.product_list]
      .some((value) => (value ?? "").toLocaleLowerCase("de-CH").includes(key))
  );
}

// Only share in-flight requests on the SAME authenticated client.
// No completed-result cache: a later reload reads fresh database values.
const inFlight = new WeakMap<SupabaseClient, Map<string, Promise<SofortrabattReportRow[]>>>();

export function loadSofortrabattReport(
  supabase: SupabaseClient,
  filters: { from?: string; to?: string; search?: string }
): Promise<SofortrabattReportRow[]> {
  let requests = inFlight.get(supabase);
  if (!requests) {
    requests = new Map();
    inFlight.set(supabase, requests);
  }
  const key = JSON.stringify([filters.from ?? "", filters.to ?? "", (filters.search ?? "").trim()]);
  const existing = requests.get(key);
  if (existing) return existing;
  const request = fetchSofortrabattReport(supabase, filters);
  requests.set(key, request);
  const clear = () => {
    if (requests.get(key) === request) requests.delete(key);
  };
  // Handle both outcomes without leaving a rejected .finally() promise behind.
  void request.then(clear, clear);
  return request;
}
