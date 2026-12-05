// Geschäftsjahr: April bis März. Bei Bedarf zentral anpassen.
export const FISCAL_YEAR_START_MONTH = 4;
export const PERIODS = [
  ["current_month", "Aktueller Monat"], ["last_month", "Letzter Monat"],
  ["current_quarter", "Aktuelles Quartal"], ["last_quarter", "Letztes Quartal"],
  ["fiscal_year", "Aktuelles Fiscal Year"], ["last_fiscal_year", "Letztes Fiscal Year"],
  ["calendar_year", "Aktuelles Kalenderjahr"], ["custom", "Benutzerdefiniert"],
] as const;
export function reportPeriod(period: string) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Zurich", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date());
  const y = Number(parts.find(p => p.type === "year")?.value);
  const m = Number(parts.find(p => p.type === "month")?.value) - 1;
  const d = Number(parts.find(p => p.type === "day")?.value);
  const date = (year: number, month: number, day: number) => new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);
  const today = date(y,m,d);
  const q = Math.floor(m / 3) * 3;
  const fy = y - (m < FISCAL_YEAR_START_MONTH - 1 ? 1 : 0);
  switch (period) {
    case "last_month": return { fromDate: date(y,m-1,1), toDate: date(y,m,0) };
    case "current_quarter": return { fromDate: date(y,q,1), toDate: today };
    case "last_quarter": return { fromDate: date(y,q-3,1), toDate: date(y,q,0) };
    case "fiscal_year": return { fromDate: date(fy,FISCAL_YEAR_START_MONTH-1,1), toDate: today };
    case "last_fiscal_year": return { fromDate: date(fy-1,FISCAL_YEAR_START_MONTH-1,1), toDate: date(fy,FISCAL_YEAR_START_MONTH-1,0) };
    case "calendar_year": return { fromDate: date(y,0,1), toDate: today };
    default: return { fromDate: date(y,m,1), toDate: today };
  }
}

export type ProductFilters = { ph2: string; ph3: string; category: string; gruppe: string };
export const EMPTY_PRODUCT_FILTERS: ProductFilters = { ph2: "", ph3: "", category: "", gruppe: "" };
export function orderReportArgs(from: string, to: string, search = "", filters: ProductFilters = EMPTY_PRODUCT_FILTERS) {
  return { p_from: from, p_to: to, p_search: search.trim() || undefined, p_ph2: filters.ph2 || undefined, p_ph3: filters.ph3 || undefined, p_category: filters.category || undefined, p_gruppe: filters.gruppe || undefined };
}

export const AREA_LABELS: Record<string,string> = { TME: "TV & Zubehör", HAV: "Home Audio & Video", PEN: "Personal Audio & Gaming", DIM: "Digital Imaging", MOB: "Mobile", MSO: "Professional Solutions", NPP: "NPP" };
export const GROUP_LABELS: Record<string,string> = { LCD: "LCD TV & Zubehör", OED: "OLED TV", MDR: "Kopfhörer", WSK: "Tragbare Lautsprecher", HTE: "Heimkino", HVE: "Blu-ray & DVD", AMC: "Systemkameras & Objektive", ACC: "Foto-Zubehör", GHS: "Gaming Headsets", GMS: "Gaming" };

// Virtuelle Report-Typen: PH3-Stammdaten bleiben unverändert.
export function productTypeLabel(value: string) {
  return value.startsWith("type:") ? value.slice(5) : GROUP_LABELS[value] ?? value;
}

// Keep RPC and export parameters compatible with the existing text field.
export function selectedProductTypes(value: string): string[] {
  return value.startsWith("multi:") ? value.slice(6).split("|").filter(Boolean) : value ? [value] : [];
}
export function encodeProductTypes(values: string[]): string {
  const unique = [...new Set(values)].sort();
  return unique.length > 1 ? `multi:${unique.join("|")}` : unique[0] ?? "";
}
export function matchesProductFilter(rowValue: string | null, filter: string, field: string): boolean {
  return !filter || (field === "ph3" ? selectedProductTypes(filter).includes(rowValue ?? "") : rowValue === filter);
}
