"use client";

import { useState } from "react";
import { YearSelector } from "@/components/molecules/YearSelector";
import { SalesBarChart } from "@/components/organisms/SalesBarChart";
import { salesByYear } from "@/data/sales";
import type { SalesYear } from "@/types/sales";

const years: SalesYear[] = [2022, 2023, 2024];

export function SalesDashboard() {
  const [selectedYear, setSelectedYear] = useState<SalesYear>(2024);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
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
      <SalesBarChart data={salesByYear[selectedYear]} />
    </section>
  );
}
