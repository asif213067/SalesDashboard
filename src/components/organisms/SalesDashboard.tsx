"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Card } from "@/components/atoms/Card";
import { Skeleton } from "@/components/atoms/Skeleton";
import { ChartTypeSwitcher } from "@/components/molecules/ChartTypeSwitcher";
import { ErrorState } from "@/components/molecules/ErrorState";
import { StatCard } from "@/components/molecules/StatCard";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { YearSelector } from "@/components/molecules/YearSelector";
import { SalesBarChart } from "@/components/organisms/SalesBarChart";
import { SalesLineChart } from "@/components/organisms/SalesLineChart";
import { SalesPieChart } from "@/components/organisms/SalesPieChart";
import { useSalesData } from "@/hooks/useSalesData";
import { formatNumber, formatPercent } from "@/lib/format";
import {
  filterByThreshold,
  getAverage,
  getBestMonth,
  getGrowth,
  getTotal,
  parseThreshold,
} from "@/lib/sales";
import type { ChartType, MonthlySale, SalesYear } from "@/types/sales";

const years: SalesYear[] = [2022, 2023, 2024];
const chartTypeOptions: ChartType[] = ["bar", "line", "pie"];

const previousYearByYear: Partial<Record<SalesYear, SalesYear>> = {
  2023: 2022,
  2024: 2023,
};

function SalesDashboardSkeleton() {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">Loading sales data</span>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <Card key={item} className="flex h-full flex-col">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="mt-2 h-8 w-28" />
            <div className="mt-auto flex items-center gap-2 pt-3">
              <Skeleton className="h-6 w-16" />
              <Skeleton className="h-4 w-12" />
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <Skeleton className="h-7 w-36" />
            <Skeleton className="mt-1 h-5 w-48" />
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Skeleton className="h-9 w-44" />
            <Skeleton className="h-9 w-48" />
          </div>
        </div>
        <Skeleton className="h-80 w-full" />
      </Card>
    </div>
  );
}

export function SalesDashboard() {
  const [selectedYear, setSelectedYear] = useState<SalesYear>(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState("");
  const { data, status, refetch } = useSalesData();

  if (status === "loading") {
    return <SalesDashboardSkeleton />;
  }

  if (status === "error" || data === null) {
    return (
      <ErrorState
        message="We couldn't load the sales data. Please check your connection and try again."
        onRetry={refetch}
      />
    );
  }

  const selectedData = data[selectedYear];
  const filteredData = filterByThreshold(
    selectedData,
    parseThreshold(threshold),
  );
  const visibleMonthCount = filteredData.length;
  const previousYear = previousYearByYear[selectedYear];
  const previousData: MonthlySale[] | undefined = previousYear
    ? data[previousYear]
    : undefined;
  const totalSales = getTotal(selectedData);
  const averageSales = getAverage(selectedData);
  const bestMonth = getBestMonth(selectedData);
  const growth = getGrowth(selectedData, previousData);
  const growthValue = growth === null ? "N/A" : formatPercent(growth);
  const growthHint = previousYear
    ? `vs ${previousYear}`
    : "No previous year";

  const renderChart = () => {
    if (chartType === "line") {
      return <SalesLineChart data={filteredData} />;
    }

    if (chartType === "pie") {
      return <SalesPieChart data={filteredData} />;
    }

    return <SalesBarChart data={filteredData} />;
  };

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
        <div className="mb-3 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-slate-900">
              Monthly Sales
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Sales performance for {selectedYear}
            </p>
          </div>
          <div className="flex min-w-0 flex-wrap items-end gap-2 sm:gap-3">
            <ChartTypeSwitcher
              options={chartTypeOptions}
              selected={chartType}
              onChange={setChartType}
            />
            <YearSelector
              years={years}
              selected={selectedYear}
              onChange={setSelectedYear}
            />
            <ThresholdFilter value={threshold} onChange={setThreshold} />
          </div>
        </div>
        <p aria-live="polite" className="mb-6 text-sm text-slate-500">
          Showing {visibleMonthCount} of {selectedData.length} months
        </p>
        {visibleMonthCount === 0 ? (
          <div className="flex h-80 w-full flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 text-center">
            <p className="max-w-sm text-sm text-slate-500">
              No months meet this minimum sales threshold. Try a lower value or
              clear the filter.
            </p>
            <Button onClick={() => setThreshold("")}>Clear</Button>
          </div>
        ) : (
          renderChart()
        )}
      </Card>
    </div>
  );
}
