export type SalesYear = 2022 | 2023 | 2024;

export type ChartType = "bar" | "line" | "pie";

export interface MonthlySale {
  month: string;
  sales: number;
}

export type SalesData = Record<SalesYear, MonthlySale[]>;
