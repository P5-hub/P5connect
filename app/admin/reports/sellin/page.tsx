"use client";

import {
  Fragment,
  useRef,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import Link from "next/link";
import ReportProductFilters from "@/components/admin/ReportProductFilters";
import { PERIODS, reportPeriod, AREA_LABELS, productTypeLabel } from "@/lib/report-filters";
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  PackageSearch,
  RefreshCcw,
  Search,
  Store,
} from "lucide-react";

import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type SellinProductTotal = {
  ph2: string | null;
  ph3: string | null;
  category: string | null;
  gruppe: string | null;
  product_id: number | null;
  sony_article: string | null;
  product_name: string | null;
  ean: string | null;

  position_count: number | null;
  order_count: number | null;
  total_quantity: number | null;
  total_revenue: number | null;
  total_invest: number | null;
  unique_dealer_count: number | null;

  standard_quantity: number | null;
  display_quantity: number | null;
  messe_quantity: number | null;

  avg_price: number | null;
  min_price: number | null;
  max_price: number | null;

  first_order_date: string | null;
  last_order_date: string | null;
};

type SellinDashboardTotals = {
  product_count: number | null;
  position_count: number | null;
  order_count: number | null;
  dealer_count: number | null;
  total_quantity: number | null;
  total_revenue: number | null;
  total_invest: number | null;
  standard_quantity: number | null;
  display_quantity: number | null;
  messe_quantity: number | null;
};

type SellinDealerTotal = {
  dealer_id: number | null;
  dealer_name: string | null;
  login_nr: string | null;
  kam: string | null;
  city: string | null;

  position_count: number | null;
  order_count: number | null;
  total_quantity: number | null;
  total_revenue: number | null;
  total_invest: number | null;

  standard_quantity: number | null;
  display_quantity: number | null;
  messe_quantity: number | null;

  avg_price: number | null;
  min_price: number | null;
  max_price: number | null;

  first_order_date: string | null;
  last_order_date: string | null;
};

type SellinOrderDetail = {
  item_id: number;
  submission_id: number;

  dealer_id: number | null;
  dealer_name: string | null;
  login_nr: string | null;
  kam: string | null;
  city: string | null;

  product_id: number | null;
  sony_article: string | null;
  product_name: string | null;
  ean: string | null;

  sellin_mode: string | null;
  menge: number | null;
  preis: number | null;
  umsatz: number | null;

  invest: number | null;
  total_invest: number | null;

  distributor: string | null;
  dealer_reference: string | null;
  customer_number: string | null;
  order_number: string | null;

  created_at: string | null;
  order_date: string | null;
};

type DealerOption = {
  dealer_id: number;
  name: string | null;
  login_nr: string | null;
};

type AppliedFilters = {
  fromDate: string;
  toDate: string;
  mode: string;
  dealerId: string;
  search: string;
  ph2: string;
  ph3: string;
  category: string;
  gruppe: string;
};

type ProductFilters = Pick<AppliedFilters, "ph2" | "ph3" | "category" | "gruppe">;
type ProductFilterOption = { [K in keyof ProductFilters]: string | null };
const EMPTY_PRODUCT_FILTERS: ProductFilters = { ph2: "", ph3: "", category: "", gruppe: "" };
const FILTER_FIELDS = ["ph2", "ph3", "category", "gruppe"] as const;
type AreaTotal = { ph2: string | null; total_quantity: number; total_revenue: number; total_invest: number };
function rpcFilters(f: AppliedFilters) {
  return { p_from: f.fromDate, p_to: f.toDate, p_mode: f.mode === "all" ? undefined : f.mode,
    p_dealer_id: f.dealerId === "all" ? undefined : Number(f.dealerId), p_search: f.search.trim() || undefined,
    p_ph2: f.ph2 || undefined, p_ph3: f.ph3 || undefined, p_category: f.category || undefined, p_gruppe: f.gruppe || undefined };
}
// PostgREST kann die Resultatmenge begrenzen. Alle Seiten abholen.
async function readAll<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>) {
  const rows: T[] = [];
  const pageSize = 500;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await fetchPage(offset, offset + pageSize - 1);
    if (error) throw error;
    rows.push(...(data ?? []));
    if ((data?.length ?? 0) < pageSize) return rows;
  }
}

function formatCurrency(value: number | null | undefined) {
  return Number(value ?? 0).toLocaleString("de-CH", {
    style: "currency",
    currency: "CHF",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatInvest(value: number | null | undefined) {
  return value == null ? "–" : formatCurrency(value);
}

function investPerUnit(total: number | null | undefined, quantity: number | null | undefined) {
  return total == null || !Number(quantity) ? null : Number(total) / Number(quantity);
}

function formatInteger(value: number | null | undefined) {
  return Number(value ?? 0).toLocaleString("de-CH", {
    maximumFractionDigits: 0,
  });
}

function formatDecimal(value: number | null | undefined) {
  return Number(value ?? 0).toLocaleString("de-CH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function formatDate(value: string | null | undefined) {
  if (!value) return "–";

  return new Date(`${value}T00:00:00`).toLocaleDateString("de-CH");
}

function getProductLabel(product: SellinProductTotal) {
  return (
    product.sony_article ||
    product.product_name ||
    product.ean ||
    `Produkt #${product.product_id ?? "-"}`
  );
}

function getProductKey(product: SellinProductTotal) {
  return JSON.stringify([product.product_id, product.ean]);
}

function getModeLabel(mode: string | null | undefined) {
  if (mode === "display") return "Display";
  if (mode === "messe") return "Messe";
  return "Standard";
}

function getModeClass(mode: string | null | undefined) {
  if (mode === "display") {
    return "border-blue-200 bg-blue-50 text-blue-700";
  }

  if (mode === "messe") {
    return "border-violet-200 bg-violet-50 text-violet-700";
  }

  return "border-gray-200 bg-gray-50 text-gray-700";
}

function StatCard({
  title,
  value,
  subtitle,
  negative = false,
}: {
  negative?: boolean;
  title: string;
  value: string;
  subtitle?: string;
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {title}
      </div>

      <div className={`mt-2 break-words text-xl font-semibold 2xl:text-2xl ${negative ? "text-red-600" : "text-gray-900"}`}>
        {value}
      </div>

      {subtitle ? (
        <div className="mt-1 text-xs text-gray-500">{subtitle}</div>
      ) : null}
    </div>
  );
}

function ModeBreakdown({
  standard,
  display,
  messe,
}: {
  standard: number | null | undefined;
  display: number | null | undefined;
  messe: number | null | undefined;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-1.5">
      <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-1 text-xs font-medium text-gray-700">
        S {formatInteger(standard)}
      </span>

      <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
        D {formatInteger(display)}
      </span>

      <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-1 text-xs font-medium text-violet-700">
        M {formatInteger(messe)}
      </span>
    </div>
  );
}

export default function SellinReportsPage() {
  const supabase = useMemo(() => createClient(), []);

  const [initialPeriod] = useState(() => reportPeriod("current_month"));
  const [period, setPeriod] = useState("current_month");
  const [productFilters, setProductFilters] = useState<ProductFilters>(EMPTY_PRODUCT_FILTERS);
  const [filterOptions, setFilterOptions] = useState<ProductFilterOption[]>([]);
  const [filterError, setFilterError] = useState(false);
  const [areas, setAreas] = useState<AreaTotal[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const requestId = useRef(0);
  const detailRequest = useRef(0);
  const orderRequest = useRef(0);

  const [fromDate, setFromDate] = useState(initialPeriod.fromDate);
  const [toDate, setToDate] = useState(initialPeriod.toDate);
  const [modeFilter, setModeFilter] = useState("all");
  const [dealerFilter, setDealerFilter] = useState("all");
  const [search, setSearch] = useState("");

  const [appliedFilters, setAppliedFilters] = useState<AppliedFilters>({
    ...initialPeriod,
    ...EMPTY_PRODUCT_FILTERS,
    mode: "all",
    dealerId: "all",
    search: "",
  });

  const [dealerOptions, setDealerOptions] = useState<DealerOption[]>([]);

  const [view, setView] = useState<"products" | "dealers">("products");
  const [refreshVersion, setRefreshVersion] = useState(0);
  const [dealerExport, setDealerExport] = useState<{ filters: AppliedFilters; version: number; rows: SellinDealerTotal[] } | null>(null);
  const [products, setProducts] = useState<SellinProductTotal[]>([]);
  const [loadedFilters, setLoadedFilters] = useState<AppliedFilters | null>(null);
  const [dashboardTotals, setDashboardTotals] =
    useState<SellinDashboardTotals | null>(null);
  const [dealerTotals, setDealerTotals] = useState<SellinDealerTotal[]>([]);
  const [orderDetails, setOrderDetails] = useState<SellinOrderDetail[]>([]);

  const [selectedProduct, setSelectedProduct] =
    useState<SellinProductTotal | null>(null);

    

  const [selectedDealer, setSelectedDealer] =
    useState<SellinDealerTotal | null>(null);

  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingDealers, setLoadingDealers] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const loadDealerOptions = useCallback(async () => {
    const { data, error } = await supabase
      .from("dealers")
      .select("dealer_id, name, login_nr")
      .order("name", { ascending: true });

    if (error) {
      console.error("Händleroptionen laden:", error);
      setDealerOptions([]);
      return;
    }

    setDealerOptions((data ?? []) as DealerOption[]);
  }, [supabase]);

  const loadProducts = useCallback(async () => {
    const id = ++requestId.current;
    setDealerExport(null);
    setRefreshVersion(v => v + 1);
    ++detailRequest.current;
    ++orderRequest.current;
    setLoadingDealers(false);
    setLoadingOrders(false);
    setLoadError(null);
    setAreas([]);
    setLoadingProducts(true);
    setSelectedProduct(null);
    setSelectedDealer(null);
    setDealerTotals([]);
    setOrderDetails([]);
    setDashboardTotals(null);

    try {
      const rpcParams = rpcFilters(appliedFilters);
      const [productRows, totalsResult, areaResult] = await Promise.all([
        readAll((from,to) => supabase.rpc("report_products_v2", rpcParams).order("total_quantity", { ascending: false }).order("product_id").order("ean").range(from,to)),
        supabase.rpc("report_dashboard_v2", rpcParams),
        supabase.rpc("report_areas_v2", rpcParams),
      ]);
      if (totalsResult.error) throw totalsResult.error;
      if (areaResult.error) throw areaResult.error;
      if (id !== requestId.current) return;
      setProducts(productRows as SellinProductTotal[]);
      setLoadedFilters(appliedFilters);
      setAreas((areaResult.data ?? []) as AreaTotal[]);

      setDashboardTotals(
        ((totalsResult.data ?? [])[0] ??
          null) as SellinDashboardTotals | null
      );
    } catch (error) {
      if (id !== requestId.current) return;
      setLoadError("Sell-in-Daten konnten nicht geladen werden.");
      console.error("Sell-in Produktdaten laden:", error);
      setProducts([]);
      setDashboardTotals(null);
    } finally {
      if (id === requestId.current) setLoadingProducts(false);
    }
  }, [supabase, appliedFilters]);

  useEffect(() => {
    loadDealerOptions();
    let cancelled = false;
    readAll((from,to) => supabase.rpc("report_product_filters_v2").order("ph2").order("ph3").order("category").order("gruppe").range(from,to))
      .then(data => { if (!cancelled) setFilterOptions(data as ProductFilterOption[]); })
      .catch(error => { console.error("Produktfilter:", error); if (!cancelled) setFilterError(true); });
    return () => { cancelled = true; };
  }, [loadDealerOptions, supabase]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const openProduct = async (product: SellinProductTotal) => {
    const id = ++detailRequest.current;
    ++orderRequest.current;
    setLoadingOrders(false);
    const clickedKey = getProductKey(product);
    const selectedKey = selectedProduct
      ? getProductKey(selectedProduct)
      : null;

    if (clickedKey === selectedKey) {
      setLoadingDealers(false);
      setSelectedProduct(null);
      setSelectedDealer(null);
      setDealerTotals([]);
      setOrderDetails([]);
      return;
    }

    setSelectedProduct(product);
    setSelectedDealer(null);
    setDealerTotals([]);
    setOrderDetails([]);
    setLoadingDealers(true);

    try {
      const data = await readAll((from,to) => supabase.rpc("report_dealers_v2", {
        ...rpcFilters(appliedFilters), p_product_id: product.product_id ?? undefined,
        p_ean: product.ean ?? undefined,
      }).order("total_quantity", { ascending: false }).order("dealer_id").range(from,to));
      if (id === detailRequest.current) setDealerTotals(data as SellinDealerTotal[]);
    } catch (error) {
      if (id !== detailRequest.current) return;
      console.error("Sell-in Händlerdaten laden:", error);
      alert("Händlerdaten konnten nicht geladen werden.");
      setDealerTotals([]);
    } finally {
      if (id === detailRequest.current) setLoadingDealers(false);
    }
  };

  const openDealer = async (dealer: SellinDealerTotal) => {
    if (!selectedProduct || !dealer.dealer_id) return;

    const id = ++orderRequest.current;
    if (selectedDealer?.dealer_id === dealer.dealer_id) {
      setLoadingOrders(false);
      setSelectedDealer(null);
      setOrderDetails([]);
      return;
    }

    setSelectedDealer(dealer);
    setOrderDetails([]);
    setLoadingOrders(true);

    try {
      const data = await readAll((from,to) => supabase.rpc("report_order_items_v2", {
        ...rpcFilters(appliedFilters), p_product_id: selectedProduct.product_id ?? undefined,
        p_ean: selectedProduct.ean ?? undefined, p_dealer_id: dealer.dealer_id ?? undefined,
      }).order("order_date", { ascending: false }).order("submission_id", { ascending: false }).order("item_id", { ascending: false }).range(from,to));
      if (id === orderRequest.current) setOrderDetails(data as SellinOrderDetail[]);
    } catch (error) {
      if (id !== orderRequest.current) return;
      console.error("Sell-in Bestelldetails laden:", error);
      alert("Bestelldetails konnten nicht geladen werden.");
      setOrderDetails([]);
    } finally {
      if (id === orderRequest.current) setLoadingOrders(false);
    }
  };

  const applyFilters = () => {
    if (!fromDate || !toDate) {
      alert("Bitte Von- und Bis-Datum auswählen.");
      return;
    }

    if (fromDate > toDate) {
      alert("Das Von-Datum darf nicht nach dem Bis-Datum liegen.");
      return;
    }

    setAppliedFilters({
      fromDate,
      toDate,
      mode: modeFilter,
      dealerId: dealerFilter,
      search: search.trim(),
      ...productFilters,
    });
  };

  const resetFilters = () => {
    const dates = reportPeriod("current_month");
    setPeriod("current_month");
    setFromDate(dates.fromDate);
    setToDate(dates.toDate);
    setProductFilters(EMPTY_PRODUCT_FILTERS);
    setModeFilter("all");
    setDealerFilter("all");
    setSearch("");

    setAppliedFilters({
      ...dates,
      ...EMPTY_PRODUCT_FILTERS,
      mode: "all",
      dealerId: "all",
      search: "",
    });
  };

  const selectPeriod = (value: string) => {
    setPeriod(value);
    if (value === "custom") return;
    const dates = reportPeriod(value);
    setFromDate(dates.fromDate);
    setToDate(dates.toDate);
    setAppliedFilters({ ...dates, mode: modeFilter, dealerId: dealerFilter, search: search.trim(), ...productFilters });
  };
  const pending = fromDate !== appliedFilters.fromDate || toDate !== appliedFilters.toDate || modeFilter !== appliedFilters.mode || dealerFilter !== appliedFilters.dealerId || search.trim() !== appliedFilters.search || FILTER_FIELDS.some(key => productFilters[key] !== appliedFilters[key]);
  const validDates = Boolean(fromDate && toDate && fromDate <= toDate);
  useEffect(() => {
    if (!validDates || !pending) return;
    const next = { fromDate, toDate, mode: modeFilter, dealerId: dealerFilter, search: search.trim(), ...productFilters };
    const timer = window.setTimeout(() => setAppliedFilters(next), search.trim() !== appliedFilters.search ? 400 : 0);
    return () => window.clearTimeout(timer);
  }, [validDates, pending, fromDate, toDate, modeFilter, dealerFilter, search, productFilters, appliedFilters.search]);
  const exportProductsCsv = () => {
  const selectedDealer =
    appliedFilters.dealerId === "all"
      ? null
      : dealerOptions.find(
          (dealer) => String(dealer.dealer_id) === appliedFilters.dealerId
        );

  const dealerLabel = selectedDealer
    ? `${selectedDealer.name ?? `Dealer #${selectedDealer.dealer_id}`}${
        selectedDealer.login_nr ? ` · ${selectedDealer.login_nr}` : ""
      }`
    : "Alle Händler";

  const header = [
    "Händlerfilter",
    "Händler ID",
    "Händler Login",
    "Zeitraum von",
    "Zeitraum bis",
    "Kondition Filter",
    "Produkt",
    "Produktname",
    "EAN",
    "PH2", "PH3", "Kategorie", "Serie",
    "Menge Total",
    "Standard",
    "Display",
    "Messe",
    "Umsatz",
    "Invest pro Stück",
    "Invest Total",
    "Händler",
    "Bestellungen",
    "Positionen",
    "Durchschnittspreis",
    "Min Preis",
    "Max Preis",
    "Erste Bestellung",
    "Letzte Bestellung",
  ];

  const rows = products.map((row) => [
    dealerLabel,
    selectedDealer?.dealer_id ?? "",
    selectedDealer?.login_nr ?? "",
    appliedFilters.fromDate,
    appliedFilters.toDate,
    appliedFilters.mode === "all" ? "Alle Konditionen" : appliedFilters.mode,
    row.sony_article ?? "",
    row.product_name ?? "",
    row.ean ? `="${row.ean}"` : "",
    row.ph2 ?? "", row.ph3 ?? "", row.category ?? "", row.gruppe ?? "",
    row.total_quantity ?? 0,
    row.standard_quantity ?? 0,
    row.display_quantity ?? 0,
    row.messe_quantity ?? 0,
    row.total_revenue ?? 0,
    investPerUnit(row.total_invest, row.total_quantity) ?? "",
    row.total_invest ?? "",
    row.unique_dealer_count ?? 0,
    row.order_count ?? 0,
    row.position_count ?? 0,
    row.avg_price ?? 0,
    row.min_price ?? 0,
    row.max_price ?? 0,
    row.first_order_date ?? "",
    row.last_order_date ?? "",
  ]);

  const safeDealerLabel = selectedDealer
    ? `${selectedDealer.name ?? selectedDealer.dealer_id}`
        .replaceAll("/", "-")
        .replaceAll("\\", "-")
        .replaceAll(":", "-")
        .replaceAll("*", "-")
        .replaceAll("?", "-")
        .replaceAll('"', "")
        .replaceAll("<", "")
        .replaceAll(">", "")
        .replaceAll("|", "")
        .replaceAll(" ", "_")
    : "alle_haendler";

  downloadCsv(
    header,
    rows,
    `sellin_produkte_${safeDealerLabel}_${appliedFilters.fromDate}_${appliedFilters.toDate}.csv`
  );
};

  const exportDealersCsv = () => {
    if (!selectedProduct) return;

    const header = [
      "Produkt",
      "EAN",
      "PH2", "PH3", "Kategorie", "Serie",
      "Händler",
      "Login",
      "KAM",
      "Ort",
      "Menge Total",
      "Standard",
      "Display",
      "Messe",
      "Umsatz",
    "Invest pro Stück",
    "Invest Total",
      "Bestellungen",
      "Positionen",
      "Durchschnittspreis",
      "Erste Bestellung",
      "Letzte Bestellung",
    ];

    const rows = dealerTotals.map((row) => [
      getProductLabel(selectedProduct),
      selectedProduct.ean ? `="${selectedProduct.ean}"` : "",
      selectedProduct.ph2 ?? "", selectedProduct.ph3 ?? "", selectedProduct.category ?? "", selectedProduct.gruppe ?? "",
      row.dealer_name ?? "",
      row.login_nr ?? "",
      row.kam ?? "",
      row.city ?? "",
      row.total_quantity ?? 0,
      row.standard_quantity ?? 0,
      row.display_quantity ?? 0,
      row.messe_quantity ?? 0,
      row.total_revenue ?? 0,
    investPerUnit(row.total_invest, row.total_quantity) ?? "",
    row.total_invest ?? "",
      row.order_count ?? 0,
      row.position_count ?? 0,
      row.avg_price ?? 0,
      row.first_order_date ?? "",
      row.last_order_date ?? "",
    ]);

    downloadCsv(
      header,
      rows,
      `sellin_haendler_${getProductLabel(selectedProduct)}_${appliedFilters.fromDate}_${appliedFilters.toDate}.csv`
    );
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/reports"
            className="mb-2 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900"
          >
            <ChevronLeft className="h-4 w-4" />
            Zurück zu Reports
          </Link>

          <div className="flex items-center gap-2">
            <PackageSearch className="h-6 w-6 text-blue-600" />
            <h1 className="text-2xl font-semibold text-gray-900">
              Sell-in Dashboard
            </h1>
          </div>

          <p className="mt-1 text-sm text-gray-500">
            Produkte total analysieren und nach Händler sowie Bestellung
            aufschlüsseln.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={loadProducts}
            disabled={loadingProducts}
          >
            <RefreshCcw
              className={`mr-2 h-4 w-4 ${
                loadingProducts ? "animate-spin" : ""
              }`}
            />
            Aktualisieren
          </Button>

          <Button
            type="button"
            onClick={() => {
              if (view === "products") exportProductsCsv();
              else if (dealerExport && dealerExport.filters === appliedFilters && dealerExport.version === refreshVersion) exportDealerOverview(dealerExport.rows, appliedFilters);
            }}
            disabled={loadingProducts || pending || !validDates || loadedFilters !== appliedFilters || (view === "products" ? !products.length : !dealerExport?.rows.length || dealerExport.filters !== appliedFilters || dealerExport.version !== refreshVersion)}
          >
            <Download className="mr-2 h-4 w-4" />
            {view === "dealers" ? "Händler CSV" : appliedFilters.dealerId === "all"
              ? "Produkte CSV"
              : "Händler-Produkte CSV"}
          </Button>
        </div>
      </div>

      <Card className="rounded-2xl border border-gray-200 p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-end gap-3">
          <div className="min-w-[220px]">
            <label className="mb-1 block text-xs font-medium text-gray-500">Zeitraum</label>
            <select value={period} onChange={e => selectPeriod(e.target.value)} className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm">
              {PERIODS.map(([value,label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <span className="pb-2 text-xs text-gray-500">Aktiv: {formatDate(appliedFilters.fromDate)} – {formatDate(appliedFilters.toDate)}{pending ? (validDates ? " · Filter werden aktualisiert…" : " · Bitte gültigen Zeitraum auswählen") : ""}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Von
            </label>

            <input
              type="date"
              value={fromDate}
              onChange={(event) => { setFromDate(event.target.value); setPeriod("custom"); }}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Bis
            </label>

            <input
              type="date"
              value={toDate}
              onChange={(event) => { setToDate(event.target.value); setPeriod("custom"); }}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Kondition
            </label>

            <select
              value={modeFilter}
              onChange={(event) => setModeFilter(event.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="all">Alle Konditionen</option>
              <option value="standard">Standard</option>
              <option value="display">Display</option>
              <option value="messe">Messe</option>
            </select>
          </div>

          <div className="lg:col-span-3">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Händler
            </label>

            <select
              value={dealerFilter}
              onChange={(event) => setDealerFilter(event.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="all">Alle Händler</option>

              {dealerOptions.map((dealer) => (
                <option
                  key={dealer.dealer_id}
                  value={String(dealer.dealer_id)}
                >
                  {dealer.name || `Dealer #${dealer.dealer_id}`}
                  {dealer.login_nr ? ` · ${dealer.login_nr}` : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="relative lg:col-span-3">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Produkt
            </label>

            <Search className="absolute left-3 top-8 h-4 w-4 text-gray-400" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") applyFilters();
              }}
              placeholder="Produkt, Artikel, EAN oder Bestell-Nr."
              className="w-full rounded-md border border-gray-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>
        </div>

        <ReportProductFilters value={productFilters} options={filterOptions} error={filterError} onChange={setProductFilters}/>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" onClick={resetFilters}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            Zurücksetzen
          </Button>


        </div>
      </Card>

      {loadError && !loadingProducts ? (
        <Card className="p-4 text-sm text-red-700" role="alert">{loadError}</Card>
      ) : loadingProducts || (loadedFilters !== appliedFilters && !loadError) ? (
        <Card className="rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Sell-in-Daten werden geladen…
          </div>
        </Card>
      ) : (
        <>
          <div className="space-y-3">
          {/* Kommerzielle Kennzahlen */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            <StatCard
              title="Produkte"
              value={formatInteger(dashboardTotals?.product_count)}
            />

            <StatCard
              title="Menge total"
              value={formatInteger(dashboardTotals?.total_quantity)}
            />

            <StatCard
              title="Umsatz"
              value={formatCurrency(dashboardTotals?.total_revenue)}
            />

            <StatCard
              title="Invest Total"
              negative={Number(dashboardTotals?.total_invest) < 0}
              value={formatInvest(dashboardTotals?.total_invest)}
            />

            <StatCard
              title="Ø Invest / Stück"
              negative={Number(dashboardTotals?.total_invest) < 0}
              value={formatInvest(
                investPerUnit(
                  dashboardTotals?.total_invest,
                  dashboardTotals?.total_quantity
                )
              )}
            />
          </div>

          {/* Operative Kennzahlen */}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
            <StatCard
              title="Händler"
              value={formatInteger(dashboardTotals?.dealer_count)}
            />

            <StatCard
              title="Bestellungen"
              value={formatInteger(dashboardTotals?.order_count)}
            />

            <StatCard
              title="Positionen"
              value={formatInteger(dashboardTotals?.position_count)}
            />

            <StatCard
              title="Standard"
              value={formatInteger(dashboardTotals?.standard_quantity)}
            />

            <StatCard
              title="Display"
              value={formatInteger(dashboardTotals?.display_quantity)}
            />

            <StatCard
              title="Messe"
              value={formatInteger(dashboardTotals?.messe_quantity)}
            />
          </div>
        </div>

          <Card className="overflow-hidden rounded-2xl border border-gray-200">
            <div className="border-b bg-gray-50 px-4 py-3 font-semibold text-gray-900">Produkttypen</div>
            <div className="overflow-x-auto"><table className="min-w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500"><tr><th className="px-4 py-2 text-left">Bereich</th><th className="px-4 py-2 text-right">Menge</th><th className="px-4 py-2 text-right">Umsatz</th><th className="px-4 py-2 text-right">Invest Total</th></tr></thead>
              <tbody className="divide-y divide-gray-100">{areas.map(area => <tr key={area.ph2 ?? "unknown"}>
                <td className="px-4 py-2">{area.ph2 ? AREA_LABELS[area.ph2] ?? productTypeLabel(area.ph2) : "Ohne Zuordnung"}</td>
                <td className="px-4 py-2 text-right">{formatInteger(area.total_quantity)}</td>
                <td className="px-4 py-2 text-right">{formatCurrency(area.total_revenue)}</td>
                <td className="px-4 py-2 text-right"><span className={Number(area.total_invest) < 0 ? "text-red-600" : ""}>{formatInvest(area.total_invest)}</span></td>
              </tr>)}</tbody>
            </table></div>
          </Card>
          <div className="flex items-center gap-2" role="group" aria-label="Auswertungsansicht">
            <Button type="button" variant={view === "products" ? "default" : "outline"} aria-pressed={view === "products"} onClick={() => setView("products")}><PackageSearch className="mr-2 h-4 w-4"/>Produkte</Button>
            <Button type="button" variant={view === "dealers" ? "default" : "outline"} aria-pressed={view === "dealers"} onClick={() => { if (view !== "dealers") setDealerExport(null); setView("dealers"); }}><Store className="mr-2 h-4 w-4"/>Händler</Button>
          </div>
          {view === "dealers" ? <DealerOverview filters={appliedFilters} version={refreshVersion} pending={pending || !validDates} onLoaded={setDealerExport}/> : (
          <Card className="overflow-hidden rounded-2xl border border-gray-200">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-gray-50 px-4 py-3">
              <div className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <h2 className="text-base font-semibold text-gray-900">
                  Produkte total
                </h2>
                <span className="text-sm text-gray-500">
                  ({products.length})
                </span>
              </div>

              <div className="text-xs text-gray-500">
                {formatDate(appliedFilters.fromDate)} bis{" "}
                {formatDate(appliedFilters.toDate)}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                  <tr>
                    <th className="w-10 px-3 py-3" />
                    <th className="px-4 py-3 text-left">Produkt</th>
                    <th className="px-4 py-3 text-left">EAN</th>
                    <th className="px-4 py-3 text-right">
                      Menge total
                    </th>
                    <th className="px-4 py-3 text-right">Umsatz</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Invest / Stück</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Invest Total</th>
                    <th className="px-4 py-3 text-right">Händler</th>
                    <th className="px-4 py-3 text-right">
                      Konditionsmix
                    </th>
                    <th className="px-4 py-3 text-right">Ø Preis</th>
                    <th className="px-4 py-3 text-left">
                      Letzte Bestellung
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {products.map((product) => {
                    const key = getProductKey(product);
                    const isSelected =
                      selectedProduct !== null &&
                      getProductKey(selectedProduct) === key;

                    return (
                      <Fragment key={key}>
                        <tr
                          onClick={() => openProduct(product)}
                          className={`cursor-pointer transition hover:bg-blue-50 ${
                            isSelected ? "bg-blue-50" : "bg-white"
                          }`}
                        >
                          <td className="px-3 py-3 text-center">
                            {isSelected ? (
                              <ChevronDown className="h-4 w-4 text-blue-600" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-gray-400" />
                            )}
                          </td>

                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">
                              {product.sony_article || "–"}
                            </div>

                            {product.product_name !==
                            product.sony_article ? (
                              <div className="text-xs text-gray-500">
                                {product.product_name || "–"}
                              </div>
                            ) : null}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {product.ean || "–"}
                          </td>

                          <td className="px-4 py-3 text-right font-semibold">
                            {formatInteger(product.total_quantity)}
                          </td>

                          <td className="px-4 py-3 text-right">
                            {formatCurrency(product.total_revenue)}
                          </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap"><span className={Number(investPerUnit(product.total_invest, product.total_quantity)) < 0 ? "text-red-600" : ""}>{formatInvest(investPerUnit(product.total_invest, product.total_quantity))}</span></td>
                          <td className="px-4 py-3 text-right whitespace-nowrap font-medium"><span className={Number(product.total_invest) < 0 ? "text-red-600" : ""}>{formatInvest(product.total_invest)}</span></td>

                          <td className="px-4 py-3 text-right">
                            {formatInteger(
                              product.unique_dealer_count
                            )}
                          </td>

                          <td className="px-4 py-3">
                            <ModeBreakdown
                              standard={product.standard_quantity}
                              display={product.display_quantity}
                              messe={product.messe_quantity}
                            />
                          </td>

                          <td className="px-4 py-3 text-right">
                            {formatCurrency(product.avg_price)}
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {formatDate(product.last_order_date)}
                          </td>
                        </tr>

                        {isSelected ? (
                          <tr className="bg-blue-50/40">
                            <td colSpan={11} className="p-4">
                              <ProductDealerSection
                                product={product}
                                dealers={dealerTotals}
                                selectedDealer={selectedDealer}
                                orders={orderDetails}
                                loadingDealers={loadingDealers}
                                loadingOrders={loadingOrders}
                                onDealerClick={openDealer}
                                onExportDealers={exportDealersCsv}
                                exportDisabled={pending || loadedFilters !== appliedFilters}
                              />                   
                            </td>
                          </tr>
                        ) : null}
                      </Fragment>
                    );
                  })}

                  {!products.length ? (
                    <tr>
                      <td
                        colSpan={11}
                        className="px-4 py-10 text-center text-gray-500"
                      >
                        Keine Sell-in-Daten für die gewählten Filter
                        gefunden.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </Card>
          )}
        </>
      )}
    </div>
  );
}

function ProductDealerSection({
  product,
  dealers,
  selectedDealer,
  orders,
  loadingDealers,
  loadingOrders,
  onDealerClick,
  onExportDealers,
  exportDisabled,
}: {
  product: SellinProductTotal;
  dealers: SellinDealerTotal[];
  selectedDealer: SellinDealerTotal | null;
  orders: SellinOrderDetail[];
  loadingDealers: boolean;
  loadingOrders: boolean;
  onDealerClick: (dealer: SellinDealerTotal) => void;
  onExportDealers: () => void;
  exportDisabled: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-100 bg-blue-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Store className="h-5 w-5 text-blue-600" />

          <div>
            <div className="font-semibold text-gray-900">
              Händler: {getProductLabel(product)}
            </div>

            <div className="mt-0.5 text-xs text-gray-500">
              {formatInteger(product.total_quantity)} Stück ·{" "}
              {formatInteger(product.unique_dealer_count)} Händler ·{" "}
              {formatCurrency(product.total_revenue)}
            </div>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={(event) => {
            event.stopPropagation();
            onExportDealers();
          }}
          disabled={exportDisabled || loadingDealers || !dealers.length}
          className="bg-white"
        >
          <Download className="mr-2 h-4 w-4" />
          Händlerliste CSV
        </Button>
      </div>

      {loadingDealers ? (
        <div className="flex items-center gap-2 p-5 text-sm text-gray-500">
          <Loader2 className="h-4 w-4 animate-spin" />
          Händlerdaten werden geladen…
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="w-10 px-3 py-3" />
                <th className="px-4 py-3 text-left">Händler</th>
                <th className="px-4 py-3 text-left">KAM</th>
                <th className="px-4 py-3 text-right">Menge</th>
                <th className="px-4 py-3 text-right">Umsatz</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Invest / Stück</th>
                    <th className="px-4 py-3 text-right whitespace-nowrap">Invest Total</th>
                <th className="px-4 py-3 text-right">
                  Konditionsmix
                </th>
                <th className="px-4 py-3 text-right">
                  Bestellungen
                </th>
                <th className="px-4 py-3 text-left">
                  Letzte Bestellung
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {dealers.map((dealer) => {
                const isSelected =
                  selectedDealer?.dealer_id === dealer.dealer_id;

                return (
                  <Fragment
                    key={dealer.dealer_id ?? dealer.login_nr ?? "dealer"}
                  >
                    <tr
                      onClick={() => onDealerClick(dealer)}
                      className={`cursor-pointer hover:bg-gray-50 ${
                        isSelected ? "bg-gray-50" : ""
                      }`}
                    >
                      <td className="px-3 py-3 text-center">
                        {isSelected ? (
                          <ChevronDown className="h-4 w-4 text-blue-600" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-gray-400" />
                        )}
                      </td>

                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-900">
                          {dealer.dealer_name ||
                            `Dealer #${dealer.dealer_id ?? "-"}`}
                        </div>

                        <div className="text-xs text-gray-500">
                          {dealer.login_nr || "–"} ·{" "}
                          {dealer.city || "–"}
                        </div>
                      </td>

                      <td className="px-4 py-3">
                        {dealer.kam || "–"}
                      </td>

                      <td className="px-4 py-3 text-right font-semibold">
                        {formatInteger(dealer.total_quantity)}
                      </td>

                      <td className="px-4 py-3 text-right">
                        {formatCurrency(dealer.total_revenue)}
                      </td>
                          <td className="px-4 py-3 text-right whitespace-nowrap"><span className={Number(investPerUnit(dealer.total_invest, dealer.total_quantity)) < 0 ? "text-red-600" : ""}>{formatInvest(investPerUnit(dealer.total_invest, dealer.total_quantity))}</span></td>
                          <td className="px-4 py-3 text-right whitespace-nowrap font-medium"><span className={Number(dealer.total_invest) < 0 ? "text-red-600" : ""}>{formatInvest(dealer.total_invest)}</span></td>

                      <td className="px-4 py-3">
                        <ModeBreakdown
                          standard={dealer.standard_quantity}
                          display={dealer.display_quantity}
                          messe={dealer.messe_quantity}
                        />
                      </td>

                      <td className="px-4 py-3 text-right">
                        {formatInteger(dealer.order_count)}
                      </td>

                      <td className="px-4 py-3 text-gray-600">
                        {formatDate(dealer.last_order_date)}
                      </td>
                    </tr>

                    {isSelected ? (
                      <tr className="bg-gray-50/70">
                        <td colSpan={10} className="p-4">
                          <OrderDetailsTable
                            orders={orders}
                            loading={loadingOrders}
                          />
                        </td>
                      </tr>
                    ) : null}
                  </Fragment>
                );
              })}

              {!dealers.length ? (
                <tr>
                  <td
                    colSpan={10}
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    Keine Händler für dieses Produkt gefunden.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function OrderDetailsTable({
  orders,
  loading,
}: {
  orders: SellinOrderDetail[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-lg border bg-white p-5 text-sm text-gray-500">
        <Loader2 className="h-4 w-4 animate-spin" />
        Bestelldetails werden geladen…
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="border-b bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-800">
        Einzelbestellungen
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">Datum</th>
              <th className="px-4 py-3 text-left">Kondition</th>
              <th className="px-4 py-3 text-right">Menge</th>
              <th className="px-4 py-3 text-right">Preis</th>
              <th className="px-4 py-3 text-right">Umsatz</th>
              <th className="px-4 py-3 text-right">Invest / Stück</th>
              <th className="px-4 py-3 text-right">Invest Total</th>
              <th className="px-4 py-3 text-left">Distributor</th>
              <th className="px-4 py-3 text-left">Referenz</th>
              <th className="px-4 py-3 text-right">
                Bestell-ID
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.item_id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  {formatDate(order.order_date)}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full border px-2 py-1 text-xs font-medium ${getModeClass(
                      order.sellin_mode
                    )}`}
                  >
                    {getModeLabel(order.sellin_mode)}
                  </span>
                </td>

                <td className="px-4 py-3 text-right font-medium">
                  {formatInteger(order.menge)}
                </td>

                <td className="px-4 py-3 text-right">
                  {formatCurrency(order.preis)}
                </td>

                <td className="px-4 py-3 text-right">
                  {formatCurrency(order.umsatz)}
                </td>

                <td className="px-4 py-3 text-right">
                  <span className={Number(order.invest) < 0 ? "text-red-600" : ""}>{formatInvest(order.invest)}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className={Number(order.total_invest) < 0 ? "text-red-600" : ""}>{formatInvest(order.total_invest)}</span>
                </td>

                <td className="px-4 py-3">
                  {order.distributor || "–"}
                </td>

                <td className="px-4 py-3">
                  {order.dealer_reference ||
                    order.order_number ||
                    "–"}
                </td>

                <td className="px-4 py-3 text-right">
                  {order.submission_id}
                </td>
              </tr>
            ))}

            {!orders.length ? (
              <tr>
                <td
                  colSpan={10}
                  className="px-4 py-6 text-center text-gray-500"
                >
                  Keine Bestelldetails gefunden.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function downloadCsv(
  header: string[],
  rows: Array<Array<string | number>>,
  filename: string
) {
  const lines = rows.map((row) =>
    row
      .map((value) => `"${String(value).replaceAll('"', '""')}"`)
      .join(";")
  );

  const csv = ["\uFEFF" + header.join(";"), ...lines].join("\n");
  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8",
  });

  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(blob);
  anchor.download = filename;
  anchor.click();

  setTimeout(() => URL.revokeObjectURL(anchor.href), 3000);
}

const DEALER_COLUMNS = [
  ["dealer_name", "Händler"], ["city", "Ort"], ["kam", "KAM"],
  ["order_count", "Bestellungen"], ["total_quantity", "Menge"],
  ["total_revenue", "Umsatz"], ["invest_per_unit", "Invest / Stück"],
  ["total_invest", "Invest Total"], ["standard_quantity", "Standard"],
  ["display_quantity", "Display"], ["messe_quantity", "Messe"], ["last_order_date", "Letzte Bestellung"],
] as const;
type DealerSortKey = typeof DEALER_COLUMNS[number][0];
function dealerSortValue(row: SellinDealerTotal, key: DealerSortKey) {
  return key === "invest_per_unit" ? investPerUnit(row.total_invest, row.total_quantity) : row[key];
}
function exportDealerOverview(rows: SellinDealerTotal[], filters: AppliedFilters) {
  downloadCsv(["Von", "Bis", "Händler ID", "Händler", "Login", "Ort", "KAM", "Bestellungen", "Positionen", "Menge", "Umsatz", "Invest pro Stück", "Invest Total", "Standard", "Display", "Messe", "Letzte Bestellung"], rows.map(r => [filters.fromDate, filters.toDate, r.dealer_id ?? "", r.dealer_name ?? "", r.login_nr ?? "", r.city ?? "", r.kam ?? "", r.order_count ?? 0, r.position_count ?? 0, r.total_quantity ?? 0, r.total_revenue ?? 0, investPerUnit(r.total_invest,r.total_quantity) ?? "", r.total_invest ?? "", r.standard_quantity ?? 0, r.display_quantity ?? 0, r.messe_quantity ?? 0, r.last_order_date ?? ""]), `sellin_haendler_${filters.fromDate}_${filters.toDate}.csv`);
}
function DealerOverview({filters, version, pending, onLoaded}: {
  filters: AppliedFilters; version: number; pending: boolean;
  onLoaded: (value: {filters: AppliedFilters; version: number; rows: SellinDealerTotal[]} | null) => void;
}) {
  const supabase = useMemo(() => createClient(), []);
  const [result, setResult] = useState<{filters: AppliedFilters; version: number; rows: SellinDealerTotal[]} | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [sort, setSort] = useState<{key: DealerSortKey; asc: boolean}>({key:"total_revenue", asc:false});
  const [selected, setSelected] = useState<SellinDealerTotal | null>(null);
  useEffect(() => {
    let cancelled = false;
    setResult(null); setError(false); setSelected(null); onLoaded(null);
    readAll((from,to) => supabase.rpc("report_dealers_v2", rpcFilters(filters)).order("total_revenue", {ascending:false}).order("dealer_id").range(from,to))
      .then(data => { if (!cancelled) setResult({filters,version,rows:data as SellinDealerTotal[]}); })
      .catch(e => { if (!cancelled) { console.error("Händlerübersicht:",e); setError(true); } });
    return () => { cancelled = true; };
  }, [supabase,filters,version,retry,onLoaded]);
  const ready = result?.filters === filters && result.version === version;
  const rows = useMemo(() => (ready && result ? [...result.rows] : []).sort((a,b) => {
    const av = dealerSortValue(a,sort.key), bv = dealerSortValue(b,sort.key);
    if (av == null) return bv == null ? 0 : 1;
    if (bv == null) return -1;
    const cmp = typeof av === "number" && typeof bv === "number" ? av-bv : String(av).localeCompare(String(bv),"de-CH",{numeric:true});
    return (sort.asc ? cmp : -cmp) || (a.dealer_id ?? 0)-(b.dealer_id ?? 0);
  }), [ready,result,sort]);
  useEffect(() => { if (ready) onLoaded({filters,version,rows}); }, [ready,filters,version,rows,onLoaded]);
  return <Card className="overflow-hidden rounded-2xl border border-gray-200">
    <div className="flex items-center justify-between gap-2 border-b bg-gray-50 px-4 py-3"><div className="flex items-center gap-2"><Store className="h-5 w-5 text-blue-600"/><h2 className="font-semibold">Händler total ({rows.length})</h2></div><span className="text-xs text-gray-500">{formatDate(filters.fromDate)} bis {formatDate(filters.toDate)}</span></div>
    {error ? <div className="p-4 text-sm text-red-700" role="alert">Händlerdaten konnten nicht geladen werden. <Button variant="outline" size="sm" onClick={()=>setRetry(v=>v+1)}>Erneut versuchen</Button></div> : !ready ? <div className="flex gap-2 p-5 text-sm text-gray-500"><Loader2 className="h-4 w-4 animate-spin"/>Händler werden geladen…</div> : <div className="overflow-x-auto"><table className="min-w-full text-sm"><thead className="bg-gray-50 text-xs text-gray-500"><tr><th className="w-10"/>{DEALER_COLUMNS.map(([key,label],i)=><th key={key} scope="col" aria-sort={sort.key===key?(sort.asc?"ascending":"descending"):"none"} className={`whitespace-nowrap px-3 py-3 ${i<3||key==="last_order_date"?"text-left":"text-right"}`}><button type="button" onClick={()=>setSort(old=>({key,asc:old.key===key?!old.asc:i<3}))}>{label}{sort.key===key?(sort.asc?" ↑":" ↓"):""}</button></th>)}</tr></thead><tbody className="divide-y divide-gray-100">
    {rows.map(r=>{ const expanded=selected===r; return <Fragment key={r.dealer_id ?? "unknown"}><tr className={expanded?"bg-blue-50":"hover:bg-blue-50"}>
    <td className="px-3 py-3"><button type="button" disabled={pending||r.dealer_id==null} aria-label={`Produkte: ${r.dealer_name??"Händler"}`} aria-expanded={expanded} onClick={()=>setSelected(expanded?null:r)}>{expanded?<ChevronDown className="h-4 w-4"/>:<ChevronRight className="h-4 w-4"/>}</button></td>
    {DEALER_COLUMNS.map(([key],i)=>{const v=dealerSortValue(r,key);const money=key==="total_revenue"||key==="total_invest"||key==="invest_per_unit"; return <td key={key} className={`whitespace-nowrap px-3 py-3 ${i<3||key==="last_order_date"?"text-left":"text-right"} ${key==="dealer_name"?"font-medium":""} ${money&&Number(v)<0?"text-red-600":""}`}>{key==="dealer_name"?<button type="button" disabled={pending||r.dealer_id==null} onClick={()=>setSelected(expanded?null:r)} className="text-left hover:underline">{r.dealer_name??"Ohne Händlerzuordnung"}</button>:money?formatInvest(typeof v==="number"?v:null):key==="last_order_date"?formatDate(r.last_order_date):typeof v==="number"?formatInteger(v):v??"–"}</td>})}</tr>
    {expanded&&r.dealer_id!=null?<tr><td colSpan={DEALER_COLUMNS.length+1} className="bg-blue-50/40 p-4"><DealerProducts key={r.dealer_id} dealerId={r.dealer_id} filters={filters} pending={pending}/></td></tr>:null}</Fragment>})}
    {!rows.length&&<tr><td colSpan={DEALER_COLUMNS.length+1} className="p-8 text-center text-gray-500">Keine Händler für die gewählten Filter gefunden.</td></tr>}
    </tbody></table></div>}
  </Card>;
}
function DealerProducts({dealerId, filters, pending}: {dealerId:number; filters:AppliedFilters; pending:boolean}) {
  const supabase=useMemo(()=>createClient(),[]);
  const [rows,setRows]=useState<SellinProductTotal[]|null>(null);
  const [error,setError]=useState(false);
  const [selected,setSelected]=useState<SellinProductTotal|null>(null);
  useEffect(()=>{let cancelled=false;setRows(null);setError(false);setSelected(null);
    readAll((from,to)=>supabase.rpc("report_products_v2",{...rpcFilters(filters),p_dealer_id:dealerId}).order("total_revenue",{ascending:false}).order("product_id").order("ean").range(from,to)).then(data=>{if(!cancelled)setRows(data as SellinProductTotal[])}).catch(e=>{if(!cancelled){console.error(e);setError(true)}});
    return()=>{cancelled=true};},[supabase,filters,dealerId]);
  if(error)return <div role="alert" className="p-3 text-red-600">Produkte konnten nicht geladen werden. Bitte Händler erneut öffnen.</div>;
  if(!rows)return <div className="p-3 text-sm text-gray-500">Produkte werden geladen…</div>;
  return <div className="overflow-x-auto rounded-xl border bg-white"><div className="border-b bg-blue-50 p-3 font-semibold">Produkte des Händlers ({rows.length})</div><table className="min-w-full text-sm"><thead className="bg-gray-50 text-xs text-gray-500"><tr>{["Produkt","EAN","Menge","Umsatz","Invest / Stück","Invest Total","Bestellungen","Konditionsmix"].map((x,i)=><th key={x} className={`px-3 py-2 ${i<2?"text-left":"text-right"}`}>{x}</th>)}</tr></thead><tbody className="divide-y">{rows.map(p=><Fragment key={getProductKey(p)}><tr className="hover:bg-blue-50"><td className="px-3 py-3"><button type="button" disabled={pending||(p.product_id==null&&!p.ean)} aria-expanded={selected===p} onClick={()=>setSelected(selected===p?null:p)} className="flex items-center gap-1 text-left font-medium">{selected===p?<ChevronDown className="h-4 w-4"/>:<ChevronRight className="h-4 w-4"/>}{getProductLabel(p)}</button></td><td className="px-3 py-3">{p.ean??"–"}</td><td className="px-3 py-3 text-right">{formatInteger(p.total_quantity)}</td><td className="px-3 py-3 text-right">{formatCurrency(p.total_revenue)}</td><td className={`px-3 py-3 text-right ${Number(p.total_invest)<0?"text-red-600":""}`}>{formatInvest(investPerUnit(p.total_invest,p.total_quantity))}</td><td className={`px-3 py-3 text-right ${Number(p.total_invest)<0?"text-red-600":""}`}>{formatInvest(p.total_invest)}</td><td className="px-3 py-3 text-right">{formatInteger(p.order_count)}</td><td className="px-3 py-3"><ModeBreakdown standard={p.standard_quantity} display={p.display_quantity} messe={p.messe_quantity}/></td></tr>{selected===p&&<tr><td colSpan={8} className="bg-gray-50 p-3"><DealerProductOrders key={getProductKey(p)} dealerId={dealerId} product={p} filters={filters}/></td></tr>}</Fragment>)}{!rows.length&&<tr><td colSpan={8} className="p-4 text-center">Keine Produkte gefunden.</td></tr>}</tbody></table></div>;
}
function DealerProductOrders({dealerId,product,filters}:{dealerId:number;product:SellinProductTotal;filters:AppliedFilters}) {
  const supabase=useMemo(()=>createClient(),[]);
  const [rows,setRows]=useState<SellinOrderDetail[]|null>(null);
  const [error,setError]=useState(false);
  useEffect(()=>{let cancelled=false;setRows(null);setError(false);
    readAll((from,to)=>supabase.rpc("report_order_items_v2",{...rpcFilters(filters),p_dealer_id:dealerId,p_product_id:product.product_id??undefined,p_ean:product.ean??undefined}).order("order_date",{ascending:false}).order("submission_id",{ascending:false}).order("item_id",{ascending:false}).range(from,to)).then(data=>{if(!cancelled)setRows(data as SellinOrderDetail[])}).catch(e=>{if(!cancelled){console.error(e);setError(true)}});
    return()=>{cancelled=true};},[supabase,filters,dealerId,product]);
  return error?<div role="alert" className="p-3 text-red-600">Bestellungen konnten nicht geladen werden. Bitte Produkt erneut öffnen.</div>:<OrderDetailsTable orders={rows??[]} loading={rows===null}/>;
}
