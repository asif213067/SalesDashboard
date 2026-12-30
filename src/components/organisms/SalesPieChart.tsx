"use client";

import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { formatNumber } from "@/lib/format";
import type { MonthlySale } from "@/types/sales";

export interface SalesPieChartProps {
  data: MonthlySale[];
}

type TooltipValue = number | string | ReadonlyArray<number | string> | undefined;

const CHART_COLORS: readonly string[] = [
  "#4f46e5",
  "#6366f1",
  "#818cf8",
  "#0ea5e9",
  "#06b6d4",
  "#14b8a6",
  "#10b981",
  "#84cc16",
  "#eab308",
  "#f97316",
  "#f43f5e",
  "#a855f7",
];

const formatTooltipValue = (value: TooltipValue): string => {
  if (typeof value === "number") {
    return formatNumber(value);
  }

  return value === undefined ? "" : String(value);
};

export function SalesPieChart({ data }: SalesPieChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 0, right: 8, bottom: 0, left: 8 }}>
          <Pie
            data={data}
            dataKey="sales"
            nameKey="month"
            cx="50%"
            cy="50%"
            innerRadius="48%"
            outerRadius="72%"
            paddingAngle={2}
            stroke="#ffffff"
            strokeWidth={2}
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.month}
                fill={CHART_COLORS[index % CHART_COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={formatTooltipValue}
            contentStyle={{
              borderRadius: "0.75rem",
              borderColor: "#e2e8f0",
              boxShadow: "0 10px 25px -12px rgb(15 23 42 / 0.25)",
            }}
          />
          <Legend
            verticalAlign="bottom"
            align="center"
            iconType="circle"
            iconSize={10}
            itemSorter={null}
            labelStyle={{ color: "#475569", fontSize: 12 }}
            wrapperStyle={{ paddingTop: "12px" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
