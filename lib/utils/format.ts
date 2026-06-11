import { format } from "date-fns";

export function formatCurrency(value: number, currency = "AZN") {
  return new Intl.NumberFormat("az-AZ", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDate(date: string) {
  return format(new Date(date), "dd MMM yyyy");
}
