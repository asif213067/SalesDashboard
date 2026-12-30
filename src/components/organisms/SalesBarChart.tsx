"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlySale } from "@/types/sales";

export interface SalesBarChartProps {
  data: MonthlySale[];
}

type TooltipValue = number | string | ReadonlyArray<number | string> | undefined;

const salesFormatter = new Intl.NumberFormat("en-US");
const compactSalesFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const formatCompactSales = (value: number): string =>
  compactSalesFormatter.format(value);

const formatTooltipSales = (value: TooltipValue): string => {
  if (typeof value === "number") {
    return salesFormatter.format(value);
  }

  return value === undefined ? "" : String(value);
};

export function SalesBarChart({ data }: SalesBarChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid
            vertical={false}
            stroke="#e2e8f0"
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <YAxis
            width={52}
            tickLine={false}
            axisLine={false}
            tickFormatter={formatCompactSales}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <Tooltip
            formatter={formatTooltipSales}
            cursor={{ fill: "#f1f5f9" }}
            contentStyle={{
              borderRadius: "0.75rem",
              borderColor: "#e2e8f0",
              boxShadow: "0 10px 25px -12px rgb(15 23 42 / 0.25)",
            }}
          />
          <Bar
            dataKey="sales"
            name="Sales"
            fill="#4f46e5"
            radius={[6, 6, 0, 0]}
            maxBarSize={44}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
