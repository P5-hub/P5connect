import {
  CheckCircle2,
  AlertTriangle,
  ArrowDownCircle,
  ArrowUpCircle,
  ShieldCheck,
  Circle,
  AlertCircle,
  XCircle,
  Search,
} from "lucide-react";

export type PriceCheckStatus =
  | "matched"
  | "bestprice_review"
  | "below_expected"
  | "above_expected"
  | "manual_approved"
  | "missing_reference"
  | "not_checked"
  | "invalid_price";

export const PRICE_STATUS_CONFIG = {
  matched: {
    label: "Preis korrekt",
    icon: CheckCircle2,
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  bestprice_review: {
    label: "Bestpreis prüfen",
    icon: Search,
    className:
      "bg-amber-50 text-amber-700 border-amber-200",
  },
  below_expected: {
    label: "Preis zu tief",
    icon: ArrowDownCircle,
    className:
      "bg-red-50 text-red-700 border-red-200",
  },
  above_expected: {
    label: "Preis zu hoch",
    icon: ArrowUpCircle,
    className:
      "bg-orange-50 text-orange-700 border-orange-200",
  },
  manual_approved: {
    label: "Manuell freigegeben",
    icon: ShieldCheck,
    className:
      "bg-blue-50 text-blue-700 border-blue-200",
  },
  missing_reference: {
    label: "Referenzpreis fehlt",
    icon: AlertCircle,
    className:
      "bg-amber-50 text-amber-700 border-amber-200",
  },
  not_checked: {
    label: "Nicht geprüft",
    icon: Circle,
    className:
      "bg-gray-50 text-gray-600 border-gray-200",
  },
  invalid_price: {
    label: "Ungültiger Preis",
    icon: XCircle,
    className:
      "bg-red-50 text-red-700 border-red-200",
  },
  review_required: {
    label: "Preis prüfen",
    icon: AlertTriangle,
    className:
      "bg-orange-50 text-orange-700 border-orange-200",
  },
} as const;

export type OrderPriceStatusType =
  keyof typeof PRICE_STATUS_CONFIG;

interface OrderPriceStatusProps {
  status?: string | null;
  compact?: boolean;
  className?: string;
}

export function isPriceAccepted(
  status?: string | null
): boolean {
  return (
    status === "matched" ||
    status === "manual_approved"
  );
}

export function getOrderPriceStatus(
  statuses: (string | null | undefined)[]
): OrderPriceStatusType {
  if (statuses.length === 0) {
    return "not_checked";
  }

  if (statuses.every((s) => s === "not_checked" || !s)) {
    return "not_checked";
  }

  if (statuses.every((s) => s === "matched")) {
    return "matched";
  }

  if (statuses.every(isPriceAccepted)) {
    return "manual_approved";
  }

  if (statuses.includes("invalid_price")) {
    return "invalid_price";
  }

  const unresolved = statuses.filter(
    (s) => !isPriceAccepted(s)
  );

  const unique = [...new Set(unresolved)];

  if (
    unique.length === 1 &&
    unique[0] &&
    Object.prototype.hasOwnProperty.call(
      PRICE_STATUS_CONFIG,
      unique[0]
    )
  ) {
    return unique[0] as OrderPriceStatusType;
  }

  return "review_required";
}

export default function OrderPriceStatus({
  status,
  compact = false,
  className = "",
}: OrderPriceStatusProps) {
  const key =
    status &&
    Object.prototype.hasOwnProperty.call(
      PRICE_STATUS_CONFIG,
      status
    )
      ? (status as OrderPriceStatusType)
      : "not_checked";

  const config = PRICE_STATUS_CONFIG[key];
  const Icon = config.icon;

  return (
    <span
      title={config.label}
      aria-label={config.label}
      className={`
        inline-flex items-center gap-1.5
        rounded-full border
        px-2 py-0.5
        text-xs font-medium
        whitespace-nowrap
        ${config.className}
        ${className}
      `}
    >
      <Icon
        className="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      />

      {!compact && <span>{config.label}</span>}
    </span>
  );
}