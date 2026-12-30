import type { MonthlySale } from "@/types/sales";

export function getTotal(data: MonthlySale[]): number {
  return data.reduce((total, item) => total + item.sales, 0);
}

export function getAverage(data: MonthlySale[]): number {
  return data.length === 0 ? 0 : getTotal(data) / data.length;
}

export function getBestMonth(data: MonthlySale[]): MonthlySale {
  if (data.length === 0) {
    return { month: "N/A", sales: 0 };
  }

  return data.reduce((best, item) => (item.sales > best.sales ? item : best));
}

export function getGrowth(
  current: MonthlySale[],
  previous?: MonthlySale[],
): number | null {
  if (!previous || previous.length === 0) {
    return null;
  }

  const previousTotal = getTotal(previous);

  if (previousTotal === 0) {
    return null;
  }

  return ((getTotal(current) - previousTotal) / previousTotal) * 100;
}
