"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatNumber } from "@/lib/format";
import type { MonthlySale } from "@/types/sales";

export interface SalesLineChartProps {
  data: MonthlySale[];
}

type TooltipValue = number | string | ReadonlyArray<number | string> | undefined;

const formatTooltipValue = (value: TooltipValue): string => {
  if (typeof value === "number") {
    return formatNumber(value);
  }

  return value === undefined ? "" : String(value);
};

export function SalesLineChart({ data }: SalesLineChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
            tickFormatter={formatNumber}
            tick={{ fill: "#64748b", fontSize: 12 }}
          />
          <Tooltip
            formatter={formatTooltipValue}
            cursor={{ stroke: "#cbd5e1", strokeWidth: 1 }}
            contentStyle={{
              borderRadius: "0.75rem",
              borderColor: "#e2e8f0",
              boxShadow: "0 10px 25px -12px rgb(15 23 42 / 0.25)",
            }}
          />
          <Line
            type="monotone"
            dataKey="sales"
            name="Sales"
            stroke="#4f46e5"
            strokeWidth={3}
            dot={{
              r: 4,
              fill: "#4f46e5",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
            activeDot={{
              r: 6,
              fill: "#4f46e5",
              stroke: "#ffffff",
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
