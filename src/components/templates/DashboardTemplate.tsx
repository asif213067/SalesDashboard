import type { ReactNode } from "react";

export interface DashboardTemplateProps {
  children: ReactNode;
}

export function DashboardTemplate({ children }: DashboardTemplateProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Overview
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Sales Dashboard
          </h1>
          <p className="mt-2 text-base text-slate-600">
            Compare monthly sales across 2022, 2023, and 2024.
          </p>
        </header>
        {children}
      </main>
    </div>
  );
}
