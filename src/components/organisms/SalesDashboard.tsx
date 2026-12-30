"use client";

import { useState } from "react";
import { Card } from "@/components/atoms/Card";
import { StatCard } from "@/components/molecules/StatCard";
import { YearSelector } from "@/components/molecules/YearSelector";
import { SalesBarChart } from "@/components/organisms/SalesBarChart";
import { salesByYear } from "@/data/sales";
import { formatNumber, formatPercent } from "@/lib/format";
import {
  getAverage,
  getBestMonth,
  getGrowth,
  getTotal,
} from "@/lib/sales";
import type { MonthlySale, SalesYear } from "@/types/sales";

const years: SalesYear[] = [2022, 2023, 2024];

const previousYearByYear: Partial<Record<SalesYear, SalesYear>> = {
  2023: 2022,
  2024: 2023,
};

export function SalesDashboard() {
  const [selectedYear, setSelectedYear] = useState<SalesYear>(2024);
  const selectedData = salesByYear[selectedYear];
  const previousYear = previousYearByYear[selectedYear];
  const previousData: MonthlySale[] | undefined = previousYear
    ? salesByYear[previousYear]
    : undefined;
  const totalSales = getTotal(selectedData);
  const averageSales = getAverage(selectedData);
  const bestMonth = getBestMonth(selectedData);
  const growth = getGrowth(selectedData, previousData);
  const growthValue = growth === null ? "N/A" : formatPercent(growth);
  const growthHint = previousYear
    ? `vs ${previousYear}`
    : "No previous year";

  return (
    <div className="space-y-6">
      <section
        aria-label="Key sales metrics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <StatCard
          label="Total Sales"
          value={formatNumber(totalSales)}
          hint={`Full year ${selectedYear}`}
        />
        <StatCard
          label="Average per Month"
          value={formatNumber(averageSales)}
          hint="Across 12 months"
        />
        <StatCard
          label="Best Month"
          value={bestMonth.month}
          hint={`${formatNumber(bestMonth.sales)} in sales`}
        />
        <StatCard
          label="Growth vs previous year"
          value={growthValue}
          change={growth}
          hint={growthHint}
        />
      </section>

      <Card>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Monthly Sales
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Sales performance for {selectedYear}
            </p>
          </div>
          <YearSelector
            years={years}
            selected={selectedYear}
            onChange={setSelectedYear}
          />
        </div>
        <SalesBarChart data={selectedData} />
      </Card>
    </div>
  );
}
