export function formatCurrency(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value: number) {
  if (value >= 1000000000) {
    return `${(value / 1000000000).toFixed(1).replace(".0", "")} M`;
  }

  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1).replace(".0", "")} jt`;
  }

  if (value >= 1000) {
    return `${Math.round(value / 1000)} rb`;
  }

  return `${value}`;
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export function todayLabel() {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}
